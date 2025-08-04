import { MigrationInterface, QueryRunner } from "typeorm";

export class CourseTableUpdate1754142998451 implements MigrationInterface {
    name = 'CourseTableUpdate1754142998451'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "courseName"`);
        await queryRunner.query(`CREATE TYPE "public"."course_coursename_enum" AS ENUM('Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'History', 'Geography', 'Economics', 'Psychology', 'Sociology')`);
        await queryRunner.query(`ALTER TABLE "course" ADD "courseName" "public"."course_coursename_enum" NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "courseName"`);
        await queryRunner.query(`DROP TYPE "public"."course_coursename_enum"`);
        await queryRunner.query(`ALTER TABLE "course" ADD "courseName" character varying NOT NULL`);
    }

}
