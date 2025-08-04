import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { AttendanceDto } from './dto/attendance.dto';

@Controller('teacher')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Get()
  async findTeacher(
    @Query('teacherId') teacherId?: number,
    @Query('isActive') isActive?: boolean,
    @Query('limit') limit?: number,
    @Query('page') page?: number,
  ) {
    return this.teacherService.findTeacher(teacherId, isActive, limit, page);
  }

  @Patch('/markAttendance')
  async markAttendance(@Body() attendanceDto: AttendanceDto) {
    return this.teacherService.markAttendance(attendanceDto);
  }
}
