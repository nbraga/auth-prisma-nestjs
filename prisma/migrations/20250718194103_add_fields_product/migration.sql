/*
  Warnings:

  - Added the required column `companyId` to the `provider_product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userCreatorId` to the `provider_product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "provider_product" ADD COLUMN     "companyId" TEXT NOT NULL,
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "userCreatorId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "provider_product" ADD CONSTRAINT "provider_product_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product" ADD CONSTRAINT "provider_product_userCreatorId_fkey" FOREIGN KEY ("userCreatorId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
