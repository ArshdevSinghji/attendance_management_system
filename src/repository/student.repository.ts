import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Student } from 'src/student/entities/student.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class StudentRepository extends Repository<Student> {
  constructor(private dataSource: DataSource) {
    super(Student, dataSource.createEntityManager());
  }

  async findStudent(
    studentId?: number,
    limit?: number,
    page?: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.find(Student, {
      take: limit,
      skip: page ? (page - 1) * (limit || 10) : 0,
      where: { studentId },
      relations: [
        'class',
        'class.classCourses',
        'class.students',
        'class.classCourses.classCourseTeachers.teacher',
      ],
    });
  }

  async findStudentsByClassId(
    classId: number,
    studentId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    const qb = manager
      .createQueryBuilder(Student, 'student')
      .leftJoinAndSelect('student.class', 'class')
      .where('class.classId = :classId', { classId })
      .andWhere('student.studentId = :studentId', { studentId });
    return await qb.getOne();
  }

  async addStudentToClass(
    classId: number,
    studentId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;

    return await manager.update(Student, studentId, {
      class: { classId },
    });
  }

  async markAttendance(
    studentId: number,
    sessionAttended: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.update(Student, studentId, {
      sessionAttended: sessionAttended + 1,
    });
  }

  async toggleStudentActiveStatus(studentId: number, isActive: boolean) {
    return await this.manager.update(Student, studentId, {
      isActive: !isActive,
    });
  }
}
