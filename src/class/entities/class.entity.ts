import { Admin } from 'src/admin/entities/admin.entity';
import { ClassCourse } from 'src/class-course/entities/class-course.entity';
import { Standard } from 'src/enum';
import { Student } from 'src/student/entities/student.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Class {
  @PrimaryGeneratedColumn()
  classId: number;

  @Column({ type: 'enum', enum: Standard, unique: true })
  standard: string;

  @Column()
  academicYear: string;

  @OneToMany(() => Student, (studentEntity) => studentEntity.class)
  students: Student[];

  @OneToMany(() => ClassCourse, (classCourseEntity) => classCourseEntity.class)
  classCourses: ClassCourse[];

  @ManyToOne(() => Admin)
  @JoinColumn({ name: 'adminId' })
  admin: Admin;

  @Column({ default: 0 })
  session: number;
}
