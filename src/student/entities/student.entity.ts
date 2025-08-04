import { Class } from 'src/class/entities/class.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  studentId: number;

  @Column()
  studentName: string;

  @Column({ unique: true })
  uniqueStudentId: string;

  @Column({ default: 0 })
  sessionAttended: number;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Class, (classEntity) => classEntity.students)
  @JoinColumn({ name: 'classId' })
  class: Class;
}
