import { Type } from 'class-transformer';
import { IsInt, Validate, ValidateNested } from 'class-validator';
import { UniqueStudentConstraint } from 'src/customValidator/uniqueStudentConstraints';

export class CreateStudentDto {
  @ValidateNested({ each: true })
  @Type(() => StudentClass)
  @Validate(UniqueStudentConstraint)
  studentClass: StudentClass[];
}

export class StudentClass {
  @IsInt()
  classId: number;

  @IsInt()
  studentId: number;
}
