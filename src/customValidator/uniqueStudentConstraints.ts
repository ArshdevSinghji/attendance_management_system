import { Injectable } from '@nestjs/common';
import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { TeacherCourse } from 'src/class/dto/create-class.dto';
import { StudentClass } from 'src/student/dto/create-student.dto';

@ValidatorConstraint({ async: true })
@Injectable()
export class UniqueStudentConstraint implements ValidatorConstraintInterface {
  validate(value: StudentClass[], args: ValidationArguments) {
    if (!Array.isArray(value) || value.length === 0) {
      return false;
    }

    const studentIds = value.map((item) => item.studentId);
    const uniqueStudentIds = new Set(studentIds);
    if (uniqueStudentIds.size !== studentIds.length) {
      return false;
    }

    const classIds = value.map((item) => item.classId);
    const uniqueClassIds = new Set(classIds);
    if (uniqueClassIds.size !== classIds.length) {
      return false;
    }

    const combinations = value.map(
      (item) => `${item.studentId}-${item.classId}`,
    );
    const uniqueCombinations = new Set(combinations);
    if (uniqueCombinations.size !== combinations.length) {
      return false;
    }

    return true;
  }

  defaultMessage(args: ValidationArguments) {
    return 'Each teacher can only be assigned once, each course can only be assigned once, and no duplicate teacher-course combinations are allowed.';
  }
}
