import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateTeacherTable1754149984518 implements MigrationInterface {
    name = 'UpdateTeacherTable1754149984518'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "teacher" ALTER COLUMN "isActive" SET DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "teacher" ALTER COLUMN "isActive" DROP DEFAULT`);
    }

}
