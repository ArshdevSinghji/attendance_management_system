import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StudentRepository } from 'src/repository/student.repository';
import { EntityManager } from 'typeorm';

@Injectable()
export class StudentService {
  constructor(private studentRepository: StudentRepository) {}

  async toggleStudentActiveStatus(studentId: number) {
    const student = await this.studentRepository.findStudent(studentId);
    if (!student[0]) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    const result = await this.studentRepository.toggleStudentActiveStatus(
      studentId,
      student[0].isActive,
    );

    if (!result.affected) {
      throw new BadRequestException(
        `Failed to toggle active status for student with ID ${studentId}`,
      );
    }

    return {
      message: `Student with ID ${studentId} active status changed successfully`,
    };
  }

  async findStudent(
    studentId?: number,
    limit?: number,
    page?: number,
    transactionalManager?: EntityManager,
  ) {
    return await this.studentRepository.findStudent(
      studentId,
      limit,
      page,
      transactionalManager,
    );
  }

  async findStudentsByClassId(
    classId: number,
    studentId: number,
    transactionalManager?: EntityManager,
  ) {
    return await this.studentRepository.findStudentsByClassId(
      classId,
      studentId,
      transactionalManager,
    );
  }

  async addStudentToClass(
    classId: number,
    studentId: number,
    transactionalManager?: EntityManager,
  ) {
    const student = await this.findStudent(
      studentId,
      undefined,
      undefined,
      transactionalManager,
    );
    if (!student[0]) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    if (student[0].class) {
      throw new BadRequestException(
        `Student with ID ${studentId} is already assigned to a class`,
      );
    }

    if (student[0].isActive === false) {
      throw new BadRequestException('Student is not active');
    }

    const result = await this.studentRepository.addStudentToClass(
      classId,
      studentId,
      transactionalManager,
    );
    if (!result.affected) {
      throw new BadRequestException(
        `Failed to add student with ID ${studentId} to class with ID ${classId}`,
      );
    }

    return {
      message: `Student with ID ${studentId} added to class with ID ${classId} successfully`,
    };
  }

  async markAttendance(
    classId: number,
    studentId: number,
    isPresent: boolean,
    transactionalManager?: EntityManager,
  ) {
    const student = await this.studentRepository.findStudentsByClassId(
      classId,
      studentId,
      transactionalManager,
    );
    if (!student) {
      throw new BadRequestException(
        `Student with ID ${studentId} not found in class with ID ${classId}`,
      );
    }

    if (student.isActive === false) {
      throw new ForbiddenException('Student is not active');
    }

    if (!isPresent) {
      return {
        message: `Attendance for student ID ${studentId} marked as absent`,
      };
    }

    const result = await this.studentRepository.markAttendance(
      studentId,
      student.sessionAttended,
      transactionalManager,
    );

    if (!result.affected) {
      throw new BadRequestException(
        `Failed to mark attendance for student ID ${studentId}`,
      );
    }

    return {
      message: `Attendance for student ID ${studentId} marked as present`,
    };
  }
}
