import { PartialType } from '@nestjs/mapped-types';
import { CreateClassCourseDto } from './create-class-course.dto';

export class UpdateClassCourseDto extends PartialType(CreateClassCourseDto) {}
