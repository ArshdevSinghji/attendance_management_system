import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateClassStandardUnique1754136801749 implements MigrationInterface {
    name = 'UpdateClassStandardUnique1754136801749'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" ADD CONSTRAINT "UQ_8c71a511d76c7dcaacebe6b2f96" UNIQUE ("standard")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" DROP CONSTRAINT "UQ_8c71a511d76c7dcaacebe6b2f96"`);
    }

}
