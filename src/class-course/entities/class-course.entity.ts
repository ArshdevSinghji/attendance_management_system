import { ClassCourseTeacher } from 'src/class-course-teacher/entities/class-course-teacher.entity';
import { Class } from 'src/class/entities/class.entity';
import { Course } from 'src/course/entities/course.entity';
import {
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class ClassCourse {
  @PrimaryGeneratedColumn()
  classCourseId: number;

  @ManyToOne(() => Class, (classEntity) => classEntity.classCourses)
  @JoinColumn({ name: 'classId' })
  class: Class;

  @ManyToOne(() => Course, (courseEntity) => courseEntity.classCourses)
  @JoinColumn({ name: 'courseId' })
  course: Course;

  @OneToMany(
    () => ClassCourseTeacher,
    (classCourseTeacherEntity) => classCourseTeacherEntity.classCourse,
  )
  classCourseTeachers: ClassCourseTeacher[];
}
