import { Controller, Patch, Param } from '@nestjs/common';
import { StudentService } from 'src/student/student.service';
import { TeacherService } from 'src/teacher/teacher.service';

@Controller('admin')
export class AdminController {
  constructor(
    private studentService: StudentService,
    private teacherService: TeacherService,
  ) {}

  @Patch('/student/:studentId/toggleActive')
  async toggleStudentActiveStatus(@Param('studentId') studentId: string) {
    return await this.studentService.toggleStudentActiveStatus(+studentId);
  }

  @Patch('/teacher/:teacherId/toggleActive')
  async toggleTeacherActiveStatus(@Param('teacherId') teacherId: string) {
    return await this.teacherService.toggleTeacherActiveStatus(+teacherId);
  }
}
