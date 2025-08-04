import { ClassCourse } from 'src/class-course/entities/class-course.entity';
import { Subject } from 'src/enum';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  courseId: number;

  @Column({ type: 'enum', enum: Subject })
  courseName: Subject;

  @Column()
  courseDescription: string;

  @OneToMany(() => ClassCourse, (classCourseEntity) => classCourseEntity.course)
  classCourses: ClassCourse[];
}
