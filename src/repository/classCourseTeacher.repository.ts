import { Injectable } from '@nestjs/common';
import { CreateClassCourseTeacherDto } from 'src/class-course-teacher/dto/create-class-course-teacher.dto';
import { ClassCourseTeacher } from 'src/class-course-teacher/entities/class-course-teacher.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class ClassCourseTeacherRepository extends Repository<ClassCourseTeacher> {
  constructor(private dataSource: DataSource) {
    super(ClassCourseTeacher, dataSource.createEntityManager());
  }

  async createClassCourseTeacher(
    createClassCourseTeacherDto: CreateClassCourseTeacherDto,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.dataSource.manager;
    const classCourseTeacher = manager.create(ClassCourseTeacher, {
      teacher: { teacherId: createClassCourseTeacherDto.teacherId },
      classCourse: {
        classCourseId: createClassCourseTeacherDto.classCourseId,
      },
    });
    return await manager.save(classCourseTeacher);
  }

  async updateClassCourseTeacher(
    classCourseTeacherId: number,
    updateClassCourseTeacherDto: CreateClassCourseTeacherDto,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.dataSource.manager;
    await manager.update(ClassCourseTeacher, classCourseTeacherId, {
      teacher: { teacherId: updateClassCourseTeacherDto.teacherId },
      classCourse: {
        classCourseId: updateClassCourseTeacherDto.classCourseId,
      },
    });
  }
}
