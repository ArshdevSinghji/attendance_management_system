import { PartialType } from '@nestjs/mapped-types';
import { CreateClassCourseTeacherDto } from './create-class-course-teacher.dto';

export class UpdateClassCourseTeacherDto extends PartialType(CreateClassCourseTeacherDto) {}
