import { BadRequestException, Injectable } from '@nestjs/common';
import { ClassCourseRepository } from 'src/repository/classCourse.repository';
import { CreateClassCourseDto } from './dto/create-class-course.dto';
import { EntityManager } from 'typeorm';

@Injectable()
export class ClassCourseService {
  constructor(private classCourseRepository: ClassCourseRepository) {}

  async createClassCourse(
    classCourseDto: CreateClassCourseDto,
    transactionalManager?: EntityManager,
  ) {
    return this.classCourseRepository.createClassCourse(
      classCourseDto,
      transactionalManager,
    );
  }

  async findClassCourseByClassId(
    classId: number,
    courseId: number,
    transactionalManager?: EntityManager,
  ) {
    return this.classCourseRepository.findClassCourseByClassId(
      classId,
      courseId,
      transactionalManager,
    );
  }

  async updateClassCourse(
    classCourseId: number,
    classCourseDto: CreateClassCourseDto,
    transactionalManager?: EntityManager,
  ) {
    const result = await this.classCourseRepository.updateClassCourse(
      classCourseId,
      classCourseDto,
      transactionalManager,
    );

    if (!result.affected) {
      throw new BadRequestException(
        'Class course not found or no changes made',
      );
    }

    return result;
  }
}
