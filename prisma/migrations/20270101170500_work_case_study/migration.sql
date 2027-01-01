-- AlterTable
ALTER TABLE "Project" ADD COLUMN "slug" TEXT,
ADD COLUMN "line" TEXT NOT NULL DEFAULT '',
ADD COLUMN "what" TEXT NOT NULL DEFAULT '',
ADD COLUMN "video" TEXT,
ADD COLUMN "videoSmall" TEXT,
ADD COLUMN "deskOne" TEXT,
ADD COLUMN "deskTwo" TEXT,
ADD COLUMN "phoneOne" TEXT,
ADD COLUMN "phoneTwo" TEXT,
ADD COLUMN "phoneThree" TEXT,
ADD COLUMN "colourBack" TEXT NOT NULL DEFAULT '#1c1c1c',
ADD COLUMN "colourText" TEXT NOT NULL DEFAULT '#f4f0ea',
ADD COLUMN "idea" TEXT,
ADD COLUMN "hardOneTitle" TEXT,
ADD COLUMN "hardOneBody" TEXT,
ADD COLUMN "hardTwoTitle" TEXT,
ADD COLUMN "hardTwoBody" TEXT,
ADD COLUMN "phoneNote" TEXT,
ADD COLUMN "madeWith" TEXT;

-- Give any existing row a unique slug from its name, then its id if needed.
UPDATE "Project"
SET "slug" = trim(both '-' from lower(regexp_replace("name", '[^a-zA-Z0-9]+', '-', 'g')))
WHERE "slug" IS NULL OR "slug" = '';

UPDATE "Project"
SET "slug" = "slug" || '-' || substr(replace("id"::text, '-', ''), 1, 8)
WHERE "slug" = ''
   OR "slug" IN (
     SELECT "slug" FROM "Project" GROUP BY "slug" HAVING count(*) > 1
   );

UPDATE "Project"
SET "slug" = 'work-' || substr(replace("id"::text, '-', ''), 1, 12)
WHERE "slug" IS NULL OR "slug" = '';

ALTER TABLE "Project" ALTER COLUMN "slug" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");
