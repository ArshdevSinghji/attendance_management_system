import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateStudentTable1754154831333 implements MigrationInterface {
    name = 'UpdateStudentTable1754154831333'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" ADD "sessionAttended" integer NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" DROP COLUMN "sessionAttended"`);
    }

}
