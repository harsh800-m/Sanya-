import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateContentConfigDto {
  @IsString()
  @IsNotEmpty()
  key: string;

  @IsString()
  @IsNotEmpty()
  value: string;

  @IsString()
  @IsOptional()
  description?: string;
}
