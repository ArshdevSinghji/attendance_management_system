import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { TeacherRepository } from 'src/repository/teacher.repository';
import { EntityManager } from 'typeorm';
import { AttendanceDto } from './dto/attendance.dto';
import { DataSource } from 'typeorm';
import { StudentService } from 'src/student/student.service';
import { ClassService } from 'src/class/class.service';
import { ClassRepository } from 'src/repository/class.repository';

@Injectable()
export class TeacherService {
  constructor(
    private teacherRepository: TeacherRepository,
    private classRepository: ClassRepository,
    private studentService: StudentService,
    private dataSource: DataSource,
  ) {}

  async findTeacherById(
    teacherId: number,
    transactionalManager?: EntityManager,
  ) {
    return await this.teacherRepository.findTeacherById(
      teacherId,
      transactionalManager,
    );
  }

  async findTeacherByClassId(
    classId: number,
    teacherId: number,
    transactionalManager?: EntityManager,
  ) {
    return await this.teacherRepository.findTeacherByClassId(
      classId,
      teacherId,
      transactionalManager,
    );
  }

  async findTeacher(
    teacherId?: number,
    isActive?: boolean,
    limit?: number,
    page?: number,
  ) {
    return await this.teacherRepository.findTeacher(
      teacherId,
      isActive,
      limit,
      page,
    );
  }

  async markAttendance(attendanceDto: AttendanceDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const manager = queryRunner.manager;

      const { classId, teacherId, studentsAttendance } = attendanceDto;

      const classEntity = await this.classRepository.findClass(classId);
      if (!classEntity) {
        throw new NotFoundException('Class not found');
      }

      await this.classRepository.updateClassSession(
        classId,
        classEntity[0].session,
        manager,
      );

      const teacherInClass = await this.teacherRepository.findTeacherByClassId(
        classId,
        teacherId,
        manager,
      );

      if (!teacherInClass) {
        throw new UnauthorizedException(
          `Teacher with ID ${teacherId} is not authorized to mark attendance for class ${classId}`,
        );
      }

      if (!teacherInClass.isActive) {
        throw new ForbiddenException('Teacher is not active');
      }

      if (studentsAttendance && studentsAttendance.length > 0) {
        const promise = studentsAttendance.map(async (studentAttendance) => {
          const { studentId, isPresent } = studentAttendance;
          const student = await this.studentService.markAttendance(
            classId,
            studentId,
            isPresent,
            manager,
          );
          if (!student) {
            throw new BadRequestException(`Attendance not marked`);
          }
        });
        await Promise.all(promise);
      }

      await queryRunner.commitTransaction();
      return { message: 'Attendance marked successfully' };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async toggleTeacherActiveStatus(teacherId: number) {
    const teacher = await this.findTeacherById(teacherId);
    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    const result = await this.teacherRepository.toggleTeacherActiveStatus(
      teacherId,
      teacher.isActive,
    );

    if (result.affected === 0) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    return {
      message: 'Teacher active status changed successfully',
    };
  }
}
