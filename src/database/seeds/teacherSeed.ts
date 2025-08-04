import { Teacher } from 'src/teacher/entities/teacher.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export class TeacherSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const teacherRepository = dataSource.getRepository(Teacher);

    const existingTeachers = await teacherRepository.find();
    if (existingTeachers.length > 0) {
      console.log('Teachers already exist, skipping seeding.');
      return;
    }

    const teacherData = [
      {
        teacherName: 'John Doe',
        uniqueTeacherId: 'T12345',
      },
      {
        teacherName: 'Jane Smith',
        uniqueTeacherId: 'T12346',
      },
      {
        teacherName: 'Alice Johnson',
        uniqueTeacherId: 'T12347',
      },
      {
        teacherName: 'Bob Brown',
        uniqueTeacherId: 'T12348',
      },
      {
        teacherName: 'Charlie Davis',
        uniqueTeacherId: 'T12349',
      },
      {
        teacherName: 'David Wilson',
        uniqueTeacherId: 'T12350',
      },
      {
        teacherName: 'Eve Adams',
        uniqueTeacherId: 'T12351',
      },
      {
        teacherName: 'Eve Adams',
        uniqueTeacherId: 'T12352',
      },
      {
        teacherName: 'Frank Miller',
        uniqueTeacherId: 'T12353',
      },
    ];

    await teacherRepository.save(teacherData);
    console.log('Teacher Seeding successful!');
  }

  public async revert(dataSource: DataSource): Promise<any> {
    const teacherRepository = dataSource.getRepository(Teacher);
    await teacherRepository.clear();
    console.log('Teacher data cleared.');
  }
}
