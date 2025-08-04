import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get()
  async findStudent(
    @Query('studentId') studentId: number,
    @Query('limit') limit?: number,
    @Query('page') page?: number,
  ) {
    return await this.studentService.findStudent(studentId, limit, page);
  }

  @Patch()
  async addStudentToClass(@Body() studentDto: CreateStudentDto) {
    for (const studentClass of studentDto.studentClass) {
      return await this.studentService.addStudentToClass(
        studentClass.classId,
        studentClass.studentId,
      );
    }
  }
}
