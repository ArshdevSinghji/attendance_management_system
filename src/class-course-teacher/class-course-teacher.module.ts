import { Module } from '@nestjs/common';
import { ClassCourseTeacherService } from './class-course-teacher.service';
import { ClassCourseTeacherController } from './class-course-teacher.controller';
import { ClassCourseTeacherRepository } from 'src/repository/classCourseTeacher.repository';

@Module({
  controllers: [ClassCourseTeacherController],
  providers: [ClassCourseTeacherService, ClassCourseTeacherRepository],
  exports: [ClassCourseTeacherService],
})
export class ClassCourseTeacherModule {}
