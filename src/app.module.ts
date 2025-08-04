import { Module } from '@nestjs/common';
import { StudentModule } from './student/student.module';
import { AdminModule } from './admin/admin.module';
import { TeacherModule } from './teacher/teacher.module';
import { ClassModule } from './class/class.module';
import { CourseModule } from './course/course.module';
import { ClassCourseModule } from './class-course/class-course.module';
import { ClassCourseTeacherModule } from './class-course-teacher/class-course-teacher.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './data-source';

@Module({
  imports: [
    TypeOrmModule.forRoot(dataSourceOptions),
    StudentModule,
    AdminModule,
    TeacherModule,
    ClassModule,
    CourseModule,
    ClassCourseModule,
    ClassCourseTeacherModule,
  ],
})
export class AppModule {}
