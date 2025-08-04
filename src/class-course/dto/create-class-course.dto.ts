import { IsInt } from 'class-validator';

export class CreateClassCourseDto {
  @IsInt()
  classId: number;

  @IsInt()
  courseId: number;
}
