import { Module } from '@nestjs/common';
import { ClassService } from './class.service';
import { ClassController } from './class.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Class } from './entities/class.entity';
import { ClassRepository } from 'src/repository/class.repository';
import { AdminModule } from 'src/admin/admin.module';
import { ClassCourseModule } from 'src/class-course/class-course.module';
import { ClassCourseTeacherModule } from 'src/class-course-teacher/class-course-teacher.module';
import { CourseModule } from 'src/course/course.module';
import { TeacherModule } from 'src/teacher/teacher.module';
import { StudentModule } from 'src/student/student.module';
import { TeacherRepository } from 'src/repository/teacher.repository';
import { StudentRepository } from 'src/repository/student.repository';
import { ClassCourseRepository } from 'src/repository/classCourse.repository';
import { ClassCourseTeacherRepository } from 'src/repository/classCourseTeacher.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Class]),
    AdminModule,
    ClassCourseModule,
    ClassCourseTeacherModule,
    CourseModule,
    TeacherModule,
    StudentModule,
  ],
  controllers: [ClassController],
  providers: [
    ClassService,
    ClassRepository,
    TeacherRepository,
    StudentRepository,
    ClassCourseRepository,
    ClassCourseTeacherRepository,
  ],
  exports: [ClassService],
})
export class ClassModule {}
