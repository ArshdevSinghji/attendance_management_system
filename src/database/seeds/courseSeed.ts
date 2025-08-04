import { Course } from 'src/course/entities/course.entity';
import { Subject } from 'src/enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export class CourseSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    const courseRepository = dataSource.getRepository(Course);

    const existingCourses = await courseRepository.find();
    if (existingCourses.length > 0) {
      console.log('Courses already exist, skipping seeding.');
      return;
    }

    const courseData = [
      {
        courseName: Subject.MATHEMATICS,
        courseDescription:
          'Mathematics is the study of numbers, shapes, and patterns.',
      },
      {
        courseName: Subject.PHYSICS,
        courseDescription:
          'Physics is the study of matter, energy, and the fundamental forces of nature.',
      },
      {
        courseName: Subject.CHEMISTRY,
        courseDescription:
          'Chemistry is the study of substances, their properties, and how they interact with each other.',
      },
      {
        courseName: Subject.BIOLOGY,
        courseDescription:
          'Biology is the study of living organisms, their structure, function, growth, and evolution.',
      },
      {
        courseName: Subject.COMPUTER_SCIENCE,
        courseDescription:
          'Computer Science is the study of computers, algorithms, and data structures.',
      },
      {
        courseName: Subject.HISTORY,
        courseDescription:
          'History is the study of past events, particularly in human affairs.',
      },
      {
        courseName: Subject.GEOGRAPHY,
        courseDescription:
          'Geography is the study of places, the relationships between people and their environments.',
      },
      {
        courseName: Subject.ECONOMICS,
        courseDescription:
          'Economics is the study of how societies use scarce resources to produce valuable commodities and distribute them among different people.',
      },
      {
        courseName: Subject.PSYCHOLOGY,
        courseDescription:
          'Psychology is the scientific study of the mind and behavior.',
      },
      {
        courseName: Subject.SOCIOLOGY,
        courseDescription:
          'Sociology is the study of social behavior, society, patterns of social relationships, and culture.',
      },
    ];

    await courseRepository.save(courseData);
    console.log('Course Seeding successful!');
  }

  public async revert(dataSource: DataSource): Promise<any> {
    const courseRepository = dataSource.getRepository(Course);
    await courseRepository.clear();
    console.log('Course data cleared.');
  }
}
