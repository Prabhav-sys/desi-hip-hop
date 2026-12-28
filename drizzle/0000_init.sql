CREATE TABLE "albums" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(500) NOT NULL,
	"artist_id" integer,
	"release_date" varchar(50),
	"type" varchar(50),
	"label_name" varchar(255),
	"producer" varchar(255),
	"language" varchar(100),
	"description" text,
	"track_count" integer,
	"image_url" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "albums_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "artists" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"stage_name" varchar(255) NOT NULL,
	"real_name" varchar(255),
	"aliases" text,
	"city" varchar(255),
	"state" varchar(255),
	"country" varchar(100) DEFAULT 'India',
	"active_from" varchar(10),
	"active_to" varchar(10),
	"languages" text,
	"genres" text,
	"bio" text,
	"career_timeline" jsonb,
	"category" varchar(100),
	"image_url" text,
	"spotify_url" text,
	"youtube_url" text,
	"instagram_url" text,
	"documentation_score" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "artists_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "battles" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(500) NOT NULL,
	"participants" text,
	"date" varchar(50),
	"venue" varchar(255),
	"city" varchar(255),
	"league" varchar(255),
	"format" varchar(100),
	"result" text,
	"description" text,
	"video_url" text,
	"confidence" varchar(50) DEFAULT 'VERIFIED',
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "battles_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "beefs" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(500) NOT NULL,
	"participants" text,
	"start_date" varchar(50),
	"end_date" varchar(50),
	"trigger_event" text,
	"status" varchar(100),
	"type" varchar(100),
	"timeline" jsonb,
	"tracks" text,
	"context" text,
	"resolution" text,
	"confidence" varchar(50) DEFAULT 'WELL SUPPORTED',
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "beefs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "creators" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"platform" varchar(255),
	"start_date" varchar(50),
	"focus" text,
	"description" text,
	"youtube_url" text,
	"instagram_url" text,
	"website_url" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "creators_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "crews" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"founded" varchar(50),
	"founders" text,
	"city" varchar(255),
	"members" text,
	"former_members" text,
	"description" text,
	"scene" varchar(255),
	"status" varchar(100),
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "crews_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "events" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(500) NOT NULL,
	"date" varchar(50),
	"venue" varchar(255),
	"city" varchar(255),
	"type" varchar(100),
	"description" text,
	"artists_list" text,
	"historical_importance" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "events_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "labels" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"founded" varchar(50),
	"founders" text,
	"city" varchar(255),
	"parent_company" varchar(255),
	"description" text,
	"artists_list" text,
	"status" varchar(100),
	"website_url" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "labels_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "movements" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"period" varchar(100),
	"region" varchar(255),
	"description" text,
	"origin" text,
	"social_context" text,
	"impact" text,
	"key_artists" text,
	"key_events" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "movements_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "relationships" (
	"id" serial PRIMARY KEY NOT NULL,
	"source_type" varchar(100) NOT NULL,
	"source_id" integer NOT NULL,
	"target_type" varchar(100) NOT NULL,
	"target_id" integer NOT NULL,
	"relationship_type" varchar(100) NOT NULL,
	"description" text,
	"period" varchar(100),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "scenes" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"city" varchar(255),
	"state" varchar(255),
	"region" varchar(255),
	"period" varchar(100),
	"languages" text,
	"description" text,
	"origin" text,
	"evolution" text,
	"key_artists" text,
	"key_events" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "scenes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "songs" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(500) NOT NULL,
	"artist_id" integer,
	"features" text,
	"release_date" varchar(50),
	"language" varchar(100),
	"genre" varchar(100),
	"producer" varchar(255),
	"label_name" varchar(255),
	"type" varchar(50),
	"youtube_url" text,
	"spotify_url" text,
	"description" text,
	"historical_context" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "songs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "sources" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(500) NOT NULL,
	"url" text,
	"type" varchar(100),
	"tier" integer DEFAULT 5,
	"publication" varchar(255),
	"date" varchar(50),
	"entity_type" varchar(100),
	"entity_id" integer,
	"description" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "stories" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" varchar(255) NOT NULL,
	"title" varchar(500) NOT NULL,
	"subtitle" text,
	"content" text,
	"chapter" integer,
	"era" varchar(100),
	"image_url" text,
	"published" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "stories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "timeline_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"date" varchar(50) NOT NULL,
	"year" integer NOT NULL,
	"title" varchar(500) NOT NULL,
	"type" varchar(100),
	"location" varchar(255),
	"description" text,
	"why_it_matters" text,
	"confidence" varchar(50) DEFAULT 'VERIFIED',
	"era" varchar(50),
	"category" varchar(100),
	"related_artist_id" integer,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "albums" ADD CONSTRAINT "albums_artist_id_artists_id_fk" FOREIGN KEY ("artist_id") REFERENCES "public"."artists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "songs" ADD CONSTRAINT "songs_artist_id_artists_id_fk" FOREIGN KEY ("artist_id") REFERENCES "public"."artists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "timeline_events" ADD CONSTRAINT "timeline_events_related_artist_id_artists_id_fk" FOREIGN KEY ("related_artist_id") REFERENCES "public"."artists"("id") ON DELETE no action ON UPDATE no action;