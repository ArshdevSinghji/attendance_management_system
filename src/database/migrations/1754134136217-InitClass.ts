import { MigrationInterface, QueryRunner } from "typeorm";

export class InitClass1754134136217 implements MigrationInterface {
    name = 'InitClass1754134136217'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "student" ("studentId" SERIAL NOT NULL, "studentName" character varying NOT NULL, "uniqueStudentId" character varying NOT NULL, "isActive" boolean NOT NULL, "classId" integer, CONSTRAINT "PK_9316abc534487368cfd8527e8df" PRIMARY KEY ("studentId"))`);
        await queryRunner.query(`CREATE TYPE "public"."class_standard_enum" AS ENUM('Kindergarten', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th')`);
        await queryRunner.query(`CREATE TABLE "class" ("classId" SERIAL NOT NULL, "standard" "public"."class_standard_enum" NOT NULL, "academicYear" character varying NOT NULL, CONSTRAINT "PK_72719a39cdc7740c53d96c716bd" PRIMARY KEY ("classId"))`);
        await queryRunner.query(`CREATE TABLE "course" ("courseId" SERIAL NOT NULL, "courseName" character varying NOT NULL, "courseDescription" character varying NOT NULL, CONSTRAINT "PK_eda8475dda5090c7f747251dd2e" PRIMARY KEY ("courseId"))`);
        await queryRunner.query(`CREATE TABLE "class_course" ("classCourseId" SERIAL NOT NULL, "classId" integer, "courseId" integer, CONSTRAINT "PK_22db1662c4293a6823e222abf24" PRIMARY KEY ("classCourseId"))`);
        await queryRunner.query(`CREATE TABLE "teacher" ("teacherId" SERIAL NOT NULL, "teacherName" character varying NOT NULL, "uniqueTeacherId" character varying NOT NULL, "isActive" boolean NOT NULL, CONSTRAINT "PK_5e88d094d0152870a9eb4804aa9" PRIMARY KEY ("teacherId"))`);
        await queryRunner.query(`CREATE TABLE "class_course_teacher" ("classCourseTeacherId" SERIAL NOT NULL, "classCourseId" integer, "teacherId" integer, CONSTRAINT "PK_458f56b9b6b9d4a509e3e909f56" PRIMARY KEY ("classCourseTeacherId"))`);
        await queryRunner.query(`CREATE TABLE "admin" ("adminId" SERIAL NOT NULL, "adminName" character varying NOT NULL, "uniqueAdminId" character varying NOT NULL, CONSTRAINT "PK_abce4cc3fe598f242ab45e529b6" PRIMARY KEY ("adminId"))`);
        await queryRunner.query(`ALTER TABLE "student" ADD CONSTRAINT "FK_bd5c8f2ef67394162384a484ba1" FOREIGN KEY ("classId") REFERENCES "class"("classId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "class_course" ADD CONSTRAINT "FK_89d84b8919f99324d5108a9b2ef" FOREIGN KEY ("classId") REFERENCES "class"("classId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "class_course" ADD CONSTRAINT "FK_86a8d62a9395cc415cc610ea8c0" FOREIGN KEY ("courseId") REFERENCES "course"("courseId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "class_course_teacher" ADD CONSTRAINT "FK_35a9add20b866b5079a16d1c868" FOREIGN KEY ("classCourseId") REFERENCES "class_course"("classCourseId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "class_course_teacher" ADD CONSTRAINT "FK_dbfa4eed6ffaafbc383713be8d5" FOREIGN KEY ("teacherId") REFERENCES "teacher"("teacherId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class_course_teacher" DROP CONSTRAINT "FK_dbfa4eed6ffaafbc383713be8d5"`);
        await queryRunner.query(`ALTER TABLE "class_course_teacher" DROP CONSTRAINT "FK_35a9add20b866b5079a16d1c868"`);
        await queryRunner.query(`ALTER TABLE "class_course" DROP CONSTRAINT "FK_86a8d62a9395cc415cc610ea8c0"`);
        await queryRunner.query(`ALTER TABLE "class_course" DROP CONSTRAINT "FK_89d84b8919f99324d5108a9b2ef"`);
        await queryRunner.query(`ALTER TABLE "student" DROP CONSTRAINT "FK_bd5c8f2ef67394162384a484ba1"`);
        await queryRunner.query(`DROP TABLE "admin"`);
        await queryRunner.query(`DROP TABLE "class_course_teacher"`);
        await queryRunner.query(`DROP TABLE "teacher"`);
        await queryRunner.query(`DROP TABLE "class_course"`);
        await queryRunner.query(`DROP TABLE "course"`);
        await queryRunner.query(`DROP TABLE "class"`);
        await queryRunner.query(`DROP TYPE "public"."class_standard_enum"`);
        await queryRunner.query(`DROP TABLE "student"`);
    }

}
