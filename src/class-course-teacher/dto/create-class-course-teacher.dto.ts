import { IsInt } from 'class-validator';

export class CreateClassCourseTeacherDto {
  @IsInt()
  teacherId: number;

  @IsInt()
  classCourseId: number;
}
