import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateSessionToDefault1754209801973 implements MigrationInterface {
    name = 'UpdateSessionToDefault1754209801973'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" ALTER COLUMN "session" SET DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" ALTER COLUMN "session" DROP DEFAULT`);
    }

}
