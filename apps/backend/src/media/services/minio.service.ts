import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MinioService {
  private s3Client: AWS.S3;
  private bucketName: string;

  constructor() {
    const endpoint = process.env.MINIO_ENDPOINT || 'localhost';
    const port = parseInt(process.env.MINIO_PORT || '9000', 10);
    const useSSL = process.env.MINIO_USE_SSL === 'true';

    this.s3Client = new AWS.S3({
      endpoint: `${useSSL ? 'https' : 'http'}://${endpoint}:${port}`,
      accessKeyId: process.env.MINIO_ACCESS_KEY || 'minioadmin',
      secretAccessKey: process.env.MINIO_SECRET_KEY || 'minioadmin',
      s3ForcePathStyle: true,
      signatureVersion: 'v4',
    });

    this.bucketName = process.env.MINIO_BUCKET || 'wishes-media';
  }

  async uploadFile(
    file: Express.Multer.File,
    isPublic: boolean = false,
  ): Promise<{ signedUrl: string; objectKey: string; bucketName: string }> {
    const objectKey = `uploads/${uuidv4()}-${file.originalname}`;

    const params = {
      Bucket: this.bucketName,
      Key: objectKey,
      Body: file.buffer,
      ContentType: file.mimetype,
    };

    await this.s3Client.putObject(params).promise();

    const signedUrl = await this.getSignedUrl(objectKey, this.bucketName, 3600);

    return {
      signedUrl,
      objectKey,
      bucketName: this.bucketName,
    };
  }

  async getSignedUrl(
    objectKey: string,
    bucketName: string = this.bucketName,
    expiresIn: number = 3600,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      this.s3Client.getSignedUrl(
        'getObject',
        {
          Bucket: bucketName,
          Key: objectKey,
          Expires: expiresIn,
        },
        (err, url) => {
          if (err) {
            reject(err);
          } else {
            resolve(url);
          }
        },
      );
    });
  }

  async deleteFile(objectKey: string, bucketName: string = this.bucketName): Promise<void> {
    const params = {
      Bucket: bucketName,
      Key: objectKey,
    };

    await this.s3Client.deleteObject(params).promise();
  }
}
