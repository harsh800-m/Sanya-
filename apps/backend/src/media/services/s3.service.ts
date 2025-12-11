import { Injectable } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class S3Service {
  private s3Client: AWS.S3;
  private bucketName: string;

  constructor() {
    this.s3Client = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      region: process.env.AWS_REGION || 'us-east-1',
    });

    this.bucketName = process.env.AWS_S3_BUCKET || 'wishes-media';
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
      ACL: isPublic ? 'public-read' : 'private',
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
