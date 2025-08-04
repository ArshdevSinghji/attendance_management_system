import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateClassAdminRelation1754135864299 implements MigrationInterface {
    name = 'UpdateClassAdminRelation1754135864299'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" DROP CONSTRAINT "FK_363e0d42471275015bd0a3dd657"`);
        await queryRunner.query(`ALTER TABLE "class" RENAME COLUMN "adminAdminId" TO "adminId"`);
        await queryRunner.query(`ALTER TABLE "class" ADD CONSTRAINT "FK_362b4a77244812eff867eb443b2" FOREIGN KEY ("adminId") REFERENCES "admin"("adminId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" DROP CONSTRAINT "FK_362b4a77244812eff867eb443b2"`);
        await queryRunner.query(`ALTER TABLE "class" RENAME COLUMN "adminId" TO "adminAdminId"`);
        await queryRunner.query(`ALTER TABLE "class" ADD CONSTRAINT "FK_363e0d42471275015bd0a3dd657" FOREIGN KEY ("adminAdminId") REFERENCES "admin"("adminId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
