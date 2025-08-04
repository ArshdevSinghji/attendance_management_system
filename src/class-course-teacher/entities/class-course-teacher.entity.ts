import { ClassCourse } from 'src/class-course/entities/class-course.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ClassCourseTeacher {
  @PrimaryGeneratedColumn()
  classCourseTeacherId: number;

  @ManyToOne(
    () => ClassCourse,
    (classCourseEntity) => classCourseEntity.classCourseTeachers,
  )
  @JoinColumn({ name: 'classCourseId' })
  classCourse: ClassCourse;

  @ManyToOne(
    () => Teacher,
    (teacherEntity) => teacherEntity.classCourseTeachers,
  )
  @JoinColumn({ name: 'teacherId' })
  teacher: Teacher;
}
