import { ArrayMaxSize, IsArray, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateJournalEntryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(50000)
  body!: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(50)
  tags?: string[];
}
