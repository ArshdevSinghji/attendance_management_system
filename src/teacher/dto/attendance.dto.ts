import { Type } from 'class-transformer';
import { IsBoolean, IsInt, ValidateNested } from 'class-validator';

export class AttendanceDto {
  @IsInt()
  teacherId: number;

  @IsInt()
  classId: number;

  @ValidateNested({ each: true })
  @Type(() => StudentAttendance)
  studentsAttendance: StudentAttendance[];
}

export class StudentAttendance {
  @IsInt()
  studentId: number;

  @IsBoolean()
  isPresent: boolean;
}
