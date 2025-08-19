/*
  Warnings:

  - You are about to drop the column `drugId` on the `Product` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Product" DROP CONSTRAINT "Product_drugId_fkey";

-- AlterTable
ALTER TABLE "public"."Product" DROP COLUMN "drugId";
