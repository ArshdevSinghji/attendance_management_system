import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateUniqueFields1754136161403 implements MigrationInterface {
    name = 'UpdateUniqueFields1754136161403'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "admin" ADD CONSTRAINT "UQ_235d6b362d5d5bed6445ae66ca5" UNIQUE ("uniqueAdminId")`);
        await queryRunner.query(`ALTER TABLE "student" ADD CONSTRAINT "UQ_5946026052b92270f921f5286d8" UNIQUE ("uniqueStudentId")`);
        await queryRunner.query(`ALTER TABLE "teacher" ADD CONSTRAINT "UQ_658f4c8b5be4d4bcf6554f00329" UNIQUE ("uniqueTeacherId")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "teacher" DROP CONSTRAINT "UQ_658f4c8b5be4d4bcf6554f00329"`);
        await queryRunner.query(`ALTER TABLE "student" DROP CONSTRAINT "UQ_5946026052b92270f921f5286d8"`);
        await queryRunner.query(`ALTER TABLE "admin" DROP CONSTRAINT "UQ_235d6b362d5d5bed6445ae66ca5"`);
    }

}
