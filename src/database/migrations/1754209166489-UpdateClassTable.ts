import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateClassTable1754209166489 implements MigrationInterface {
    name = 'UpdateClassTable1754209166489'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" ADD "session" integer NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "session"`);
    }

}
