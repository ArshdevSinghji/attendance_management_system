import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateClassDto } from './dto/create-class.dto';
import { ClassRepository } from 'src/repository/class.repository';
import { AdminService } from 'src/admin/admin.service';
import { ClassCourseService } from 'src/class-course/class-course.service';
import { ClassCourseTeacherService } from 'src/class-course-teacher/class-course-teacher.service';
import { CourseService } from 'src/course/course.service';
import { TeacherService } from 'src/teacher/teacher.service';
import { StudentService } from 'src/student/student.service';
import { DataSource, EntityManager } from 'typeorm';
import { UpdateClassDto } from './dto/update-class.dto';

@Injectable()
export class ClassService {
  constructor(
    private classRepository: ClassRepository,
    private adminService: AdminService,
    private classCourseService: ClassCourseService,
    private classCourseTeacherService: ClassCourseTeacherService,
    private courseService: CourseService,
    private teacherService: TeacherService,
    private studentService: StudentService,
    private dataSource: DataSource,
  ) {}

  async createClass(createClassDto: CreateClassDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const manager = queryRunner.manager;

      const existingClass = await this.classRepository.findClassByStandard(
        createClassDto.standard,
        manager,
      );
      if (existingClass) {
        throw new BadRequestException(
          'Class with this standard already exists',
        );
      }

      const admin = await this.adminService.findAdminById(
        createClassDto.adminId,
        manager,
      );
      if (!admin) {
        throw new NotFoundException('Admin not found');
      }

      const savedClass = await this.classRepository.createClass(
        createClassDto,
        admin.adminId,
        manager,
      );

      if (!savedClass) {
        throw new BadRequestException('Failed to create class');
      }

      const { students } = createClassDto;

      if (students && students.length > 0) {
        const promise = students.map(async (studentId) => {
          const classStudent = await this.studentService.addStudentToClass(
            savedClass.classId,
            studentId,
            manager,
          );
          if (!classStudent) {
            throw new BadRequestException(
              `Failed to add student with ID ${studentId} to class`,
            );
          }
        });
        await Promise.all(promise);
      }

      const { teacherCourses } = createClassDto;

      if (teacherCourses && teacherCourses.length > 0) {
        const promise = teacherCourses.map(async (teacherCourse) => {
          const { teacherId, courseId } = teacherCourse;

          const course = await this.courseService.getCourseById(
            courseId,
            manager,
          );
          if (!course) {
            throw new NotFoundException(`Course with ID ${courseId} not found`);
          }

          const teacher = await this.teacherService.findTeacherById(
            teacherId,
            manager,
          );
          if (!teacher) {
            throw new NotFoundException(
              `Teacher with ID ${teacherId} not found`,
            );
          }

          if (!teacher.isActive) {
            throw new BadRequestException(
              `Teacher with ID ${teacherId} is not active`,
            );
          }

          const classCourse = await this.classCourseService.createClassCourse(
            {
              classId: savedClass.classId,
              courseId,
            },
            manager,
          );
          if (!classCourse) {
            throw new BadRequestException(
              `Failed to create class course for teacher ${teacherId} and course ${courseId}`,
            );
          }

          await this.classCourseTeacherService.createClassCourseTeacher(
            {
              teacherId,
              classCourseId: classCourse.classCourseId,
            },
            manager,
          );
        });
        await Promise.all(promise);
      }
      await queryRunner.commitTransaction();
      return savedClass;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async getClass(classId?: number, limit?: number, page?: number) {
    return await this.classRepository.findClass(classId, limit, page);
  }

  async updateClassSession(classId: number, session: number) {
    const res = await this.classRepository.updateClassSession(classId, session);
    if (!res.affected) {
      throw new NotFoundException(`Class with ID ${classId} not found`);
    }
    return {
      message: `Class session updated successfully for class ID ${classId}`,
    };
  }

  async updateClass(classId: number, updateClass: UpdateClassDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const manager = queryRunner.manager;

      const { teacherCourses, students, ...rest } = updateClass;

      if (teacherCourses && teacherCourses.length > 0) {
        const promise = teacherCourses.map(async (teacherCourse) => {
          const { teacherId, courseId } = teacherCourse;

          const course = await this.courseService.getCourseById(
            courseId,
            manager,
          );
          if (!course) {
            throw new NotFoundException(`Course with ID ${courseId} not found`);
          }

          const teacher = await this.teacherService.findTeacherById(
            teacherId,
            manager,
          );
          if (!teacher) {
            throw new NotFoundException(
              `Teacher with ID ${teacherId} not found`,
            );
          }

          if (!teacher.isActive) {
            throw new BadRequestException(
              `Teacher with ID ${teacherId} is not active`,
            );
          }

          const existingTeacherInClass =
            await this.teacherService.findTeacherByClassId(
              classId,
              teacherId,
              manager,
            );
          if (existingTeacherInClass) {
            throw new BadRequestException(
              `Teacher with ID ${teacherId} is already assigned to this class`,
            );
          }

          const existingClassCourse =
            await this.classCourseService.findClassCourseByClassId(
              classId,
              courseId,
              manager,
            );
          if (existingClassCourse) {
            await this.classCourseService.updateClassCourse(
              existingClassCourse.classCourseId,
              {
                classId: classId,
                courseId: courseId,
              },
              manager,
            );
            await this.classCourseTeacherService.updateClassCourseTeacher(
              existingClassCourse.classCourseTeachers[0].classCourseTeacherId,
              {
                teacherId: teacherId,
                classCourseId: existingClassCourse.classCourseId,
              },
              manager,
            );
          } else {
            const classCourse = await this.classCourseService.createClassCourse(
              {
                classId: classId,
                courseId: courseId,
              },
              manager,
            );
            await this.classCourseTeacherService.createClassCourseTeacher(
              {
                teacherId: teacherId,
                classCourseId: classCourse.classCourseId,
              },
              manager,
            );
          }
        });
        await Promise.all(promise);
      }

      if (students && students.length > 0) {
        const promise = students.map(async (studentId) => {
          return await this.studentService
            .findStudentsByClassId(classId, studentId, manager)
            .then((student) => {
              if (student) {
                throw new BadRequestException(
                  `Student with ID ${studentId} already assigned to class ${classId}`,
                );
              }
            });
        });
        await Promise.all(promise);

        const assignmentPromise = students.map(async (studentId) => {
          return await this.studentService.addStudentToClass(
            classId,
            studentId,
            manager,
          );
        });
        await Promise.all(assignmentPromise);
      }

      await queryRunner.commitTransaction();
      return {
        message: `Class with ID ${classId} updated successfully`,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
