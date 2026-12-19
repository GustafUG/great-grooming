import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "groomers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "groomers_id" integer;
  CREATE UNIQUE INDEX "groomers_slug_idx" ON "groomers" USING btree ("slug");
  CREATE INDEX "groomers_updated_at_idx" ON "groomers" USING btree ("updated_at");
  CREATE INDEX "groomers_created_at_idx" ON "groomers" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_groomers_fk" FOREIGN KEY ("groomers_id") REFERENCES "public"."groomers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_groomers_id_idx" ON "payload_locked_documents_rels" USING btree ("groomers_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "groomers" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "groomers" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_groomers_fk";
  
  DROP INDEX "payload_locked_documents_rels_groomers_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "groomers_id";`)
}
