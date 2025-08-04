import { Injectable, NotFoundException } from '@nestjs/common';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class TeacherRepository extends Repository<Teacher> {
  constructor(private dataSource: DataSource) {
    super(Teacher, dataSource.createEntityManager());
  }

  async findTeacherById(
    teacherId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.findOne(Teacher, {
      where: { teacherId },
    });
  }

  async findTeacherByClassId(
    classId: number,
    teacherId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    const qb = manager
      .createQueryBuilder(Teacher, 'teacher')
      .leftJoinAndSelect('teacher.classCourseTeachers', 'classCourseTeacher')
      .leftJoinAndSelect('classCourseTeacher.classCourse', 'classCourse')
      .leftJoinAndSelect('classCourse.class', 'class')
      .where('class.classId = :classId', { classId })
      .andWhere('teacher.teacherId = :teacherId', { teacherId });
    return await qb.getOne();
  }

  async findTeacher(
    teacherId?: number,
    isActive?: boolean,
    limit?: number,
    page?: number,
  ) {
    const qb = this.createQueryBuilder('teacher');

    if (teacherId) {
      qb.andWhere('teacher.teacherId = :teacherId', { teacherId });
    }

    if (isActive) {
      qb.andWhere('teacher.isActive = :isActive', { isActive });
    }

    if (limit) {
      qb.take(limit);
    }

    if (limit && page) {
      qb.skip((page - 1) * limit);
    }

    return await qb.getMany();
  }

  async toggleTeacherActiveStatus(teacherId: number, isActive: boolean) {
    return await this.update(teacherId, {
      isActive: !isActive,
    });
  }
}
