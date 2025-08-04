/*
  Warnings:

  - You are about to drop the `ProviderProduct` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProviderProductAreaOfInterest` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProviderProductPhoto` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProviderProductSpecification` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ProviderProductAreaOfInterest" DROP CONSTRAINT "ProviderProductAreaOfInterest_areaOfInterestId_fkey";

-- DropForeignKey
ALTER TABLE "ProviderProductAreaOfInterest" DROP CONSTRAINT "ProviderProductAreaOfInterest_providerProductId_fkey";

-- DropForeignKey
ALTER TABLE "ProviderProductPhoto" DROP CONSTRAINT "ProviderProductPhoto_productId_fkey";

-- DropForeignKey
ALTER TABLE "ProviderProductSpecification" DROP CONSTRAINT "ProviderProductSpecification_productId_fkey";

-- DropForeignKey
ALTER TABLE "purchase_process_requested_product_provider_products" DROP CONSTRAINT "purchase_process_requested_product_provider_products_provi_fkey";

-- DropTable
DROP TABLE "ProviderProduct";

-- DropTable
DROP TABLE "ProviderProductAreaOfInterest";

-- DropTable
DROP TABLE "ProviderProductPhoto";

-- DropTable
DROP TABLE "ProviderProductSpecification";

-- CreateTable
CREATE TABLE "provider_product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" BIGINT NOT NULL,
    "condition" "ConditionType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "provider_product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provider_product_photo" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "isMain" BOOLEAN NOT NULL DEFAULT false,
    "productId" TEXT NOT NULL,

    CONSTRAINT "provider_product_photo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provider_product_area_of_interest" (
    "id" TEXT NOT NULL,
    "providerProductId" TEXT NOT NULL,
    "areaOfInterestId" TEXT NOT NULL,

    CONSTRAINT "provider_product_area_of_interest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provider_product_specification" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "provider_product_specification_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product_provider_products" ADD CONSTRAINT "purchase_process_requested_product_provider_products_provi_fkey" FOREIGN KEY ("providerProductId") REFERENCES "provider_product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_photo" ADD CONSTRAINT "provider_product_photo_productId_fkey" FOREIGN KEY ("productId") REFERENCES "provider_product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_area_of_interest" ADD CONSTRAINT "provider_product_area_of_interest_providerProductId_fkey" FOREIGN KEY ("providerProductId") REFERENCES "provider_product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_area_of_interest" ADD CONSTRAINT "provider_product_area_of_interest_areaOfInterestId_fkey" FOREIGN KEY ("areaOfInterestId") REFERENCES "areas_of_interest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_product_specification" ADD CONSTRAINT "provider_product_specification_productId_fkey" FOREIGN KEY ("productId") REFERENCES "provider_product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
