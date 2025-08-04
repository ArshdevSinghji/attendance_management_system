import { Module } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { TeacherController } from './teacher.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Teacher } from './entities/teacher.entity';
import { TeacherRepository } from 'src/repository/teacher.repository';
import { StudentModule } from 'src/student/student.module';
import { ClassRepository } from 'src/repository/class.repository';
import { StudentRepository } from 'src/repository/student.repository';
import { ClassCourseRepository } from 'src/repository/classCourse.repository';
import { ClassCourseTeacherRepository } from 'src/repository/classCourseTeacher.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Teacher]), StudentModule],
  controllers: [TeacherController],
  providers: [
    TeacherService,
    TeacherRepository,
    ClassRepository,
    StudentRepository,
    ClassCourseRepository,
    ClassCourseTeacherRepository,
  ],
  exports: [TeacherService],
})
export class TeacherModule {}
