import { IsString, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class CreatePetalMessageDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  @IsNotEmpty()
  senderName: string;

  @IsString()
  @IsNotEmpty()
  wishId: string;
}
