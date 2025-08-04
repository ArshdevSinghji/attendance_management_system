import { Injectable } from '@nestjs/common';
import { ClassCourseTeacherRepository } from 'src/repository/classCourseTeacher.repository';
import { CreateClassCourseTeacherDto } from './dto/create-class-course-teacher.dto';
import { EntityManager } from 'typeorm';

@Injectable()
export class ClassCourseTeacherService {
  constructor(
    private classCourseTeacherRepository: ClassCourseTeacherRepository,
  ) {}

  async createClassCourseTeacher(
    createClassCourseTeacherDto: CreateClassCourseTeacherDto,
    transactionalManager?: EntityManager,
  ) {
    return await this.classCourseTeacherRepository.createClassCourseTeacher(
      createClassCourseTeacherDto,
      transactionalManager,
    );
  }

  async updateClassCourseTeacher(
    classCourseTeacherId: number,
    updateClassCourseTeacherDto: CreateClassCourseTeacherDto,
    transactionalManager?: EntityManager,
  ) {
    return await this.classCourseTeacherRepository.updateClassCourseTeacher(
      classCourseTeacherId,
      updateClassCourseTeacherDto,
      transactionalManager,
    );
  }
}
