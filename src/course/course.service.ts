import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/repository/course.repository';
import { EntityManager } from 'typeorm';

@Injectable()
export class CourseService {
  constructor(private courseRepository: CourseRepository) {}

  async getCourseById(courseId: number, transactionalManager?: EntityManager) {
    return this.courseRepository.findCourseById(courseId, transactionalManager);
  }
}
