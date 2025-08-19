/*
  Warnings:

  - Changed the type of `code` on the `Drug` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `drugId` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Drug" ADD COLUMN     "categoryId" INTEGER,
DROP COLUMN "code",
ADD COLUMN     "code" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "drugId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Drug_code_key" ON "public"."Drug"("code");

-- AddForeignKey
ALTER TABLE "public"."Product" ADD CONSTRAINT "Product_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "public"."Drug"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Drug" ADD CONSTRAINT "Drug_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;
