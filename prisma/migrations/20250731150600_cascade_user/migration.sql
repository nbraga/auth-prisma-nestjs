-- DropForeignKey
ALTER TABLE "user_role_company" DROP CONSTRAINT "user_role_company_companyId_fkey";

-- DropForeignKey
ALTER TABLE "user_role_company" DROP CONSTRAINT "user_role_company_userId_fkey";

-- AddForeignKey
ALTER TABLE "user_role_company" ADD CONSTRAINT "user_role_company_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_role_company" ADD CONSTRAINT "user_role_company_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
