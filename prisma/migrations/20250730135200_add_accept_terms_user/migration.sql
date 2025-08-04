-- DropForeignKey
ALTER TABLE "provider_product_area_of_interest" DROP CONSTRAINT "provider_product_area_of_interest_areaOfInterestId_fkey";

-- DropForeignKey
ALTER TABLE "provider_product_photo" DROP CONSTRAINT "provider_product_photo_productId_fkey";

-- DropForeignKey
ALTER TABLE "provider_product_specification" DROP CONSTRAINT "provider_product_specification_productId_fkey";

-- AlterTable
ALTER TABLE "provider_product" ADD COLUMN     "deletedByUserId" TEXT;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "acceptedPrivacyPolicy" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "acceptedTerms" BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE "provider_product_photo" ADD CONSTRAINT "provider_product_photo_productId_fkey" FOREIGN KEY ("productId") REFERENCES "provider_product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_area_of_interest" ADD CONSTRAINT "provider_product_area_of_interest_areaOfInterestId_fkey" FOREIGN KEY ("areaOfInterestId") REFERENCES "areas_of_interest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_specification" ADD CONSTRAINT "provider_product_specification_productId_fkey" FOREIGN KEY ("productId") REFERENCES "provider_product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
