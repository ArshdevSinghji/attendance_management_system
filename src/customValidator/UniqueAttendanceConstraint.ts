import { Injectable } from '@nestjs/common';
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { StudentAttendance } from 'src/teacher/dto/attendance.dto';

@ValidatorConstraint({ async: true })
@Injectable()
export class UniqueConstraint implements ValidatorConstraintInterface {
  validate(value: StudentAttendance[], args: ValidationArguments) {
    if (!Array.isArray(value) || value.length === 0) {
      return false;
    }

    const studentIds = value.map((item) => item.studentId);
    const uniqueStudentIds = new Set(studentIds);
    if (uniqueStudentIds.size !== studentIds.length) {
      return false;
    }

    const isPresentValues = value.map((item) => item.isPresent);
    const uniqueIsPresentValues = new Set(isPresentValues);
    if (uniqueIsPresentValues.size !== isPresentValues.length) {
      return false;
    }

    return true;
  }

  defaultMessage(args: ValidationArguments) {
    return 'Each student can only have one attendance record per class.';
  }
}
