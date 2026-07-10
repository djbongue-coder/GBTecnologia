import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'joao@escola.com.br' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'João Silva' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'senha123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'school_123' })
  @IsString()
  @IsOptional()
  schoolId?: string;

  @ApiProperty({ example: ['admin', 'teacher'] })
  @IsString({ each: true })
  @IsOptional()
  roles?: string[];
}
