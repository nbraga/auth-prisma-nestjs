-- CreateEnum
CREATE TYPE "ConditionType" AS ENUM ('LIKE_NEW', 'NEW', 'USED');

-- CreateEnum
CREATE TYPE "InvitationStatus" AS ENUM ('PENDING', 'REJECTED', 'ACCEPTED');

-- CreateEnum
CREATE TYPE "AreasOfInterestStatus" AS ENUM ('PENDING', 'REJECTED', 'ACCEPTED');

-- CreateEnum
CREATE TYPE "PurchaseProcessStatus" AS ENUM ('CANCELLED', 'PENDING', 'WAITING', 'STARTED', 'ANALYZING', 'FINISHED');

-- CreateEnum
CREATE TYPE "RoleType" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'PURCHASER', 'PROVIDER', 'ACCOUNTANT');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED');

-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "proofOfLife" TEXT,
    "sector" TEXT,
    "status" "UserStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation" (
    "id" TEXT NOT NULL,
    "targetEmail" TEXT NOT NULL,
    "roles" "RoleType"[],
    "status" "InvitationStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),
    "sentByUserId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,

    CONSTRAINT "invitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company" (
    "id" TEXT NOT NULL,
    "cnpj" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "tradeName" TEXT NOT NULL,
    "socialName" TEXT NOT NULL,
    "stateRegistration" TEXT NOT NULL,
    "municipalRegistration" TEXT NOT NULL,

    CONSTRAINT "company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_role_company" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "role" "RoleType" NOT NULL,

    CONSTRAINT "user_role_company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_address" (
    "id" TEXT NOT NULL,
    "postalCode" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "street" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "complement" TEXT,
    "deletedAt" TIMESTAMP(3),
    "companyId" TEXT,

    CONSTRAINT "company_address_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process" (
    "id" BIGSERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "status" "PurchaseProcessStatus" NOT NULL DEFAULT 'PENDING',
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "isByProduct" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "companyAddressId" TEXT,
    "companyId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_requested_product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "purchaseProcessId" BIGINT NOT NULL,
    "userId" TEXT,

    CONSTRAINT "purchase_process_requested_product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_requested_product_provider_products" (
    "id" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "price" BIGINT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "condition" "ConditionType" NOT NULL,
    "specs" JSONB NOT NULL,
    "winnerCompanyId" TEXT,
    "providerProductId" TEXT NOT NULL,
    "purchaseProcessRequestedProductId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_requested_product_provider_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_areas_of_interest" (
    "id" TEXT NOT NULL,
    "purchaseProcessId" BIGINT NOT NULL,
    "areaOfInterestId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_areas_of_interest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_required_documents" (
    "id" TEXT NOT NULL,
    "purchaseProcessId" BIGINT NOT NULL,
    "documentId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_required_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_provider" (
    "id" TEXT NOT NULL,
    "leadTimeDays" INTEGER NOT NULL,
    "subscribedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isWinner" BOOLEAN NOT NULL DEFAULT false,
    "purchaseProcessId" BIGINT NOT NULL,
    "subscribedByUserId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_provider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "purchase_process_provider_invoice" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "updatedByUserId" TEXT,
    "purchaseProcessProviderId" TEXT NOT NULL,

    CONSTRAINT "purchase_process_provider_invoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderProduct" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" BIGINT NOT NULL,
    "condition" "ConditionType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProviderProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderProductPhoto" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "isMain" BOOLEAN NOT NULL DEFAULT false,
    "productId" TEXT NOT NULL,

    CONSTRAINT "ProviderProductPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderProductAreaOfInterest" (
    "id" TEXT NOT NULL,
    "providerProductId" TEXT NOT NULL,
    "areaOfInterestId" TEXT NOT NULL,

    CONSTRAINT "ProviderProductAreaOfInterest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderProductSpecification" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "ProviderProductSpecification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "provider_document" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "validUntil" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),
    "updatedByUserId" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,

    CONSTRAINT "provider_document_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "areas_of_interest" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "areas_of_interest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pending_areas_of_interest" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "AreasOfInterestStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "pending_areas_of_interest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "document_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "company_cnpj_key" ON "company"("cnpj");

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_sentByUserId_fkey" FOREIGN KEY ("sentByUserId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_role_company" ADD CONSTRAINT "user_role_company_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_role_company" ADD CONSTRAINT "user_role_company_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_address" ADD CONSTRAINT "company_address_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process" ADD CONSTRAINT "purchase_process_companyAddressId_fkey" FOREIGN KEY ("companyAddressId") REFERENCES "company_address"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process" ADD CONSTRAINT "purchase_process_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process" ADD CONSTRAINT "purchase_process_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product" ADD CONSTRAINT "purchase_process_requested_product_purchaseProcessId_fkey" FOREIGN KEY ("purchaseProcessId") REFERENCES "purchase_process"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product" ADD CONSTRAINT "purchase_process_requested_product_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product_provider_products" ADD CONSTRAINT "purchase_process_requested_product_provider_products_winne_fkey" FOREIGN KEY ("winnerCompanyId") REFERENCES "company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product_provider_products" ADD CONSTRAINT "purchase_process_requested_product_provider_products_provi_fkey" FOREIGN KEY ("providerProductId") REFERENCES "ProviderProduct"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_requested_product_provider_products" ADD CONSTRAINT "purchase_process_requested_product_provider_products_purch_fkey" FOREIGN KEY ("purchaseProcessRequestedProductId") REFERENCES "purchase_process_requested_product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_areas_of_interest" ADD CONSTRAINT "purchase_process_areas_of_interest_purchaseProcessId_fkey" FOREIGN KEY ("purchaseProcessId") REFERENCES "purchase_process"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_areas_of_interest" ADD CONSTRAINT "purchase_process_areas_of_interest_areaOfInterestId_fkey" FOREIGN KEY ("areaOfInterestId") REFERENCES "areas_of_interest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_required_documents" ADD CONSTRAINT "purchase_process_required_documents_purchaseProcessId_fkey" FOREIGN KEY ("purchaseProcessId") REFERENCES "purchase_process"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_required_documents" ADD CONSTRAINT "purchase_process_required_documents_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_provider" ADD CONSTRAINT "purchase_process_provider_purchaseProcessId_fkey" FOREIGN KEY ("purchaseProcessId") REFERENCES "purchase_process"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_provider" ADD CONSTRAINT "purchase_process_provider_subscribedByUserId_fkey" FOREIGN KEY ("subscribedByUserId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_provider" ADD CONSTRAINT "purchase_process_provider_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_provider_invoice" ADD CONSTRAINT "purchase_process_provider_invoice_updatedByUserId_fkey" FOREIGN KEY ("updatedByUserId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "purchase_process_provider_invoice" ADD CONSTRAINT "purchase_process_provider_invoice_purchaseProcessProviderI_fkey" FOREIGN KEY ("purchaseProcessProviderId") REFERENCES "purchase_process_provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderProductPhoto" ADD CONSTRAINT "ProviderProductPhoto_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProviderProduct"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderProductAreaOfInterest" ADD CONSTRAINT "ProviderProductAreaOfInterest_providerProductId_fkey" FOREIGN KEY ("providerProductId") REFERENCES "ProviderProduct"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderProductAreaOfInterest" ADD CONSTRAINT "ProviderProductAreaOfInterest_areaOfInterestId_fkey" FOREIGN KEY ("areaOfInterestId") REFERENCES "areas_of_interest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderProductSpecification" ADD CONSTRAINT "ProviderProductSpecification_productId_fkey" FOREIGN KEY ("productId") REFERENCES "ProviderProduct"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_document" ADD CONSTRAINT "provider_document_updatedByUserId_fkey" FOREIGN KEY ("updatedByUserId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_document" ADD CONSTRAINT "provider_document_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "provider_document" ADD CONSTRAINT "provider_document_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "document"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
