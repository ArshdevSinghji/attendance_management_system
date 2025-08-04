import { Module } from '@nestjs/common';
import { ClassCourseService } from './class-course.service';
import { ClassCourseController } from './class-course.controller';
import { ClassCourseRepository } from 'src/repository/classCourse.repository';

@Module({
  controllers: [ClassCourseController],
  providers: [ClassCourseService, ClassCourseRepository],
  exports: [ClassCourseService],
})
export class ClassCourseModule {}
