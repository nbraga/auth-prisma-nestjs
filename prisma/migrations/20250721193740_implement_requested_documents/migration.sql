/*
  Warnings:

  - A unique constraint covering the columns `[requestedDocumentId]` on the table `document` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('PENDING', 'REJECTED', 'ACCEPTED');

-- AlterTable
ALTER TABLE "document" ADD COLUMN     "requestedDocumentId" TEXT;

-- CreateTable
CREATE TABLE "requested_documents" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "note" TEXT NOT NULL,
    "status" "DocumentStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "requested_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "document_requestedDocumentId_key" ON "document"("requestedDocumentId");

-- AddForeignKey
ALTER TABLE "document" ADD CONSTRAINT "document_requestedDocumentId_fkey" FOREIGN KEY ("requestedDocumentId") REFERENCES "requested_documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;
