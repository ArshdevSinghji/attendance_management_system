import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateStudentTableSession1754156423286 implements MigrationInterface {
    name = 'UpdateStudentTableSession1754156423286'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" ALTER COLUMN "sessionAttended" SET DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" ALTER COLUMN "sessionAttended" DROP DEFAULT`);
    }

}
