import { Course } from 'src/course/entities/course.entity';
import { Subject } from 'src/enum';
import { Student } from 'src/student/entities/student.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export class StudentSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const studentRepository = dataSource.getRepository(Student);

    const existingStudents = await studentRepository.find();
    if (existingStudents.length > 0) {
      console.log('Students already exist, skipping seeding.');
      return;
    }

    const studentData = [
      {
        studentName: 'John Snow',
        uniqueStudentId: 'JS123',
      },
      {
        studentName: 'Arya Stark',
        uniqueStudentId: 'AS456',
      },
      {
        studentName: 'Tyrion Lannister',
        uniqueStudentId: 'TL789',
      },
      {
        studentName: 'Daenerys Targaryen',
        uniqueStudentId: 'DT101',
      },
      {
        studentName: 'Cersei Lannister',
        uniqueStudentId: 'CL112',
      },
      {
        studentName: 'Sansa Stark',
        uniqueStudentId: 'SS113',
      },
      {
        studentName: 'Bran Stark',
        uniqueStudentId: 'BS114',
      },
      {
        studentName: 'Jaime Lannister',
        uniqueStudentId: 'JL115',
      },
    ];

    await studentRepository.save(studentData);
    console.log('Student Seeding successful!');
  }

  public async revert(dataSource: DataSource): Promise<any> {
    const studentRepository = dataSource.getRepository(Student);
    await studentRepository.clear();
    console.log('Student data cleared.');
  }
}
