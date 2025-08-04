import { ClassCourseTeacher } from 'src/class-course-teacher/entities/class-course-teacher.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn()
  teacherId: number;

  @Column()
  teacherName: string;

  @Column({ unique: true })
  uniqueTeacherId: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(
    () => ClassCourseTeacher,
    (classCourseTeacherEntity) => classCourseTeacherEntity.teacher,
  )
  classCourseTeachers: ClassCourseTeacher[];
}
