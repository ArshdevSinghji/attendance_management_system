import { Injectable } from '@nestjs/common';
import { Admin } from 'src/admin/entities/admin.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class AdminRepository extends Repository<Admin> {
  constructor(private dataSource: DataSource) {
    super(Admin, dataSource.createEntityManager());
  }

  async findAdminById(adminId: number, transactionalManager?: EntityManager) {
    const manager = transactionalManager || this.manager;
    return await manager.findOne(Admin, {
      where: { adminId },
    });
  }
}
