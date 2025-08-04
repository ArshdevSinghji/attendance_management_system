import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateStudentTableIsActiveStatus1754156142050 implements MigrationInterface {
    name = 'UpdateStudentTableIsActiveStatus1754156142050'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" ALTER COLUMN "isActive" SET DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" ALTER COLUMN "isActive" DROP DEFAULT`);
    }

}
