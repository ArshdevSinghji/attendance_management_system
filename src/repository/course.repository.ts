import { Injectable } from '@nestjs/common';
import { Course } from 'src/course/entities/course.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class CourseRepository extends Repository<Course> {
  constructor(private dataSource: DataSource) {
    super(Course, dataSource.createEntityManager());
  }

  async findCourseById(courseId: number, transactionalManager?: EntityManager) {
    const manager = transactionalManager || this.manager;
    return await manager.findOne(Course, { where: { courseId } });
  }
}
