import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Validate,
  ValidateNested,
} from 'class-validator';
import { UniqueConstraint } from 'src/customValidator/UniqueConstraint';
import { Standard } from 'src/enum';

export class CreateClassDto {
  @IsEnum(Standard)
  standard: Standard;

  @IsString()
  @IsNotEmpty()
  academicYear: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TeacherCourse)
  @Validate(UniqueConstraint)
  teacherCourses: TeacherCourse[];

  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  students: number[];

  @IsInt()
  adminId: number;
}

export class TeacherCourse {
  @IsInt()
  teacherId: number;

  @IsInt()
  courseId: number;
}
