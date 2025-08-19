/*
  Warnings:

  - The values [delivered] on the enum `STATUS` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."STATUS_new" AS ENUM ('pending', 'delivering', 'completed', 'canceled');
ALTER TABLE "public"."Order" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "public"."Order" ALTER COLUMN "status" TYPE "public"."STATUS_new" USING ("status"::text::"public"."STATUS_new");
ALTER TYPE "public"."STATUS" RENAME TO "STATUS_old";
ALTER TYPE "public"."STATUS_new" RENAME TO "STATUS";
DROP TYPE "public"."STATUS_old";
ALTER TABLE "public"."Order" ALTER COLUMN "status" SET DEFAULT 'pending';
COMMIT;
