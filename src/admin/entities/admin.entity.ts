import { Class } from 'src/class/entities/class.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Admin {
  @PrimaryGeneratedColumn()
  adminId: number;

  @Column()
  adminName: string;

  @Column({ unique: true })
  uniqueAdminId: string;

  @OneToMany(() => Class, (classEntity) => classEntity.admin)
  classes: Class[];
}
