/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `areas_of_interest` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[pendingAreaOfInterestId]` on the table `areas_of_interest` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `note` to the `pending_areas_of_interest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "areas_of_interest" ADD COLUMN     "pendingAreaOfInterestId" TEXT;

-- AlterTable
ALTER TABLE "company" ALTER COLUMN "stateRegistration" SET DEFAULT 'ISENTO',
ALTER COLUMN "municipalRegistration" SET DEFAULT 'ISENTO';

-- AlterTable
ALTER TABLE "pending_areas_of_interest" ADD COLUMN     "note" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "areas_of_interest_name_key" ON "areas_of_interest"("name");

-- CreateIndex
CREATE UNIQUE INDEX "areas_of_interest_pendingAreaOfInterestId_key" ON "areas_of_interest"("pendingAreaOfInterestId");

-- AddForeignKey
ALTER TABLE "areas_of_interest" ADD CONSTRAINT "areas_of_interest_pendingAreaOfInterestId_fkey" FOREIGN KEY ("pendingAreaOfInterestId") REFERENCES "pending_areas_of_interest"("id") ON DELETE SET NULL ON UPDATE CASCADE;
