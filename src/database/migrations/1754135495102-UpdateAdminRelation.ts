import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateAdminRelation1754135495102 implements MigrationInterface {
    name = 'UpdateAdminRelation1754135495102'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" ADD "adminAdminId" integer`);
        await queryRunner.query(`ALTER TABLE "class" ADD CONSTRAINT "FK_363e0d42471275015bd0a3dd657" FOREIGN KEY ("adminAdminId") REFERENCES "admin"("adminId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "class" DROP CONSTRAINT "FK_363e0d42471275015bd0a3dd657"`);
        await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "adminAdminId"`);
    }

}
