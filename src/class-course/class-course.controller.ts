import { Controller } from '@nestjs/common';
import { ClassCourseService } from './class-course.service';

@Controller('class-course')
export class ClassCourseController {
  constructor(private readonly classCourseService: ClassCourseService) {}
}
