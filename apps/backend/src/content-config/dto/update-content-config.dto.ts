import { IsString, IsOptional } from 'class-validator';

export class UpdateContentConfigDto {
  @IsString()
  @IsOptional()
  key?: string;

  @IsString()
  @IsOptional()
  value?: string;

  @IsString()
  @IsOptional()
  description?: string;
}
