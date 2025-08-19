/*
  Warnings:

  - Made the column `categoryId` on table `Drug` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."Drug" DROP CONSTRAINT "Drug_categoryId_fkey";

-- AlterTable
ALTER TABLE "public"."Drug" ALTER COLUMN "categoryId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Drug" ADD CONSTRAINT "Drug_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
