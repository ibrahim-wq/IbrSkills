-- CreateEnum
CREATE TYPE "ContentBlockType" AS ENUM ('HERO', 'OBJECTIVES', 'THEORY', 'DEFINITION', 'IMAGE', 'EXAMPLE', 'ACTIVITY', 'QUIZ', 'SIMULATION', 'SUMMARY', 'HOMEWORK', 'VIDEO', 'CODE', 'FORMULA', 'TABLE');

-- CreateTable
CREATE TABLE "ContentBlock" (
    "id" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "type" "ContentBlockType" NOT NULL,
    "order" INTEGER NOT NULL,
    "titleEn" TEXT NOT NULL,
    "titleUr" TEXT NOT NULL,
    "contentEn" TEXT NOT NULL,
    "contentUr" TEXT NOT NULL,
    "imageUrl" TEXT,
    "videoUrl" TEXT,
    "code" TEXT,
    "formula" TEXT,
    "tableData" JSONB,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContentBlock_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ContentBlock_lessonId_idx" ON "ContentBlock"("lessonId");

-- CreateIndex
CREATE INDEX "ContentBlock_type_idx" ON "ContentBlock"("type");

-- CreateIndex
CREATE UNIQUE INDEX "ContentBlock_lessonId_order_key" ON "ContentBlock"("lessonId", "order");

-- AddForeignKey
ALTER TABLE "ContentBlock" ADD CONSTRAINT "ContentBlock_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
