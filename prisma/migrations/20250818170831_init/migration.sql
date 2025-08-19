/*
  Warnings:

  - You are about to drop the column `categoryId` on the `Drug` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Drug" DROP CONSTRAINT "Drug_categoryId_fkey";

-- AlterTable
ALTER TABLE "public"."Drug" DROP COLUMN "categoryId";
