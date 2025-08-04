import { Injectable } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto';
import { AdminRepository } from 'src/repository/admin.repository';
import { EntityManager } from 'typeorm';

@Injectable()
export class AdminService {
  constructor(private readonly adminRepository: AdminRepository) {}

  async findAdminById(adminId: number, transactionalManager?: EntityManager) {
    return await this.adminRepository.findAdminById(
      adminId,
      transactionalManager,
    );
  }
}
