import { IsString, IsNotEmpty, IsDateString, MaxLength } from 'class-validator';
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Le titre est requis' })
  @MaxLength(255, { message: 'Le titre ne peut pas dépasser 255 caractères' })
  title: string;
  @IsString()
  @IsNotEmpty({ message: 'La description est requise' })
  description: string;
  @IsDateString(
    {},
    { message: 'La date doit être au format valide (YYYY-MM-DD)' },
  )
  @IsNotEmpty({ message: 'La date est requise' })
  date: string;
}
