import { Injectable } from '@nestjs/common';
import { CreateClassCourseDto } from 'src/class-course/dto/create-class-course.dto';
import { ClassCourse } from 'src/class-course/entities/class-course.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class ClassCourseRepository extends Repository<ClassCourse> {
  constructor(private dataSource: DataSource) {
    super(ClassCourse, dataSource.createEntityManager());
  }

  async createClassCourse(
    classCourseDto: CreateClassCourseDto,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    const classCourse = manager.create(ClassCourse, {
      class: { classId: classCourseDto.classId },
      course: { courseId: classCourseDto.courseId },
    });
    return await manager.save(classCourse);
  }

  async findClassCourseByClassId(
    classId: number,
    courseId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.findOne(ClassCourse, {
      where: { class: { classId }, course: { courseId } },
      relations: ['course', 'classCourseTeachers'],
    });
  }

  async updateClassCourse(
    classCourseId: number,
    classCourseDto: CreateClassCourseDto,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.update(ClassCourse, classCourseId, {
      class: { classId: classCourseDto.classId },
      course: { courseId: classCourseDto.courseId },
    });
  }
}
