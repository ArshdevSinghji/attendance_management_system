import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateClassDto } from 'src/class/dto/create-class.dto';
import { UpdateClassDto } from 'src/class/dto/update-class.dto';
import { Class } from 'src/class/entities/class.entity';
import { Standard } from 'src/enum';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class ClassRepository extends Repository<Class> {
  constructor(private dataSource: DataSource) {
    super(Class, dataSource.createEntityManager());
  }

  async createClass(
    classDto: CreateClassDto,
    adminId: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    const { students, ...rest } = classDto;
    const classEntity = manager.create(Class, {
      ...rest,
      admin: { adminId },
    });
    return await manager.save(classEntity);
  }

  async findClassByStandard(
    standard: Standard,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.findOne(Class, {
      where: { standard },
    });
  }

  async updateClassSession(
    classId: number,
    session: number,
    transactionalManager?: EntityManager,
  ) {
    const manager = transactionalManager || this.manager;
    return await manager.update(Class, classId, { session: session + 1 });
  }

  async findClass(classId?: number, limit?: number, page?: number) {
    const qb = this.createQueryBuilder('class');
    qb.leftJoinAndSelect('class.students', 'student');
    qb.leftJoinAndSelect('class.classCourses', 'classCourse');
    qb.leftJoinAndSelect(
      'classCourse.classCourseTeachers',
      'classCourseTeacher',
    );

    if (classId) {
      qb.where('class.classId = :classId', { classId });
    }

    if (limit && page) {
      qb.skip((page - 1) * limit);
    }

    if (limit) {
      qb.take(limit);
    }

    const count = await qb.getCount();

    return { count, classes: await qb.getMany() };
  }

  async updateClass(
    classId: number,
    updateDto: UpdateClassDto,
    transactionalManager?: EntityManager,
  ) {}
}
