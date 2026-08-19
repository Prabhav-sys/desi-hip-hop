import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  timestamp,
  jsonb,
  boolean,
} from "drizzle-orm/pg-core";

// ─── ARTISTS ───
export const artists = pgTable("artists", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  stageName: varchar("stage_name", { length: 255 }).notNull(),
  realName: varchar("real_name", { length: 255 }),
  aliases: text("aliases"), // comma-separated
  city: varchar("city", { length: 255 }),
  state: varchar("state", { length: 255 }),
  country: varchar("country", { length: 100 }).default("India"),
  activeFrom: varchar("active_from", { length: 10 }),
  activeTo: varchar("active_to", { length: 10 }),
  languages: text("languages"), // comma-separated
  genres: text("genres"),
  bio: text("bio"),
  careerTimeline: jsonb("career_timeline"), // [{year, event, description}]
  category: varchar("category", { length: 100 }), // FOUNDATIONAL, PIONEER, etc.
  imageUrl: text("image_url"),
  spotifyUrl: text("spotify_url"),
  youtubeUrl: text("youtube_url"),
  instagramUrl: text("instagram_url"),
  documentationScore: integer("documentation_score").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── SONGS ───
export const songs = pgTable("songs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  artistId: integer("artist_id").references(() => artists.id),
  features: text("features"),
  releaseDate: varchar("release_date", { length: 50 }),
  language: varchar("language", { length: 100 }),
  genre: varchar("genre", { length: 100 }),
  producer: varchar("producer", { length: 255 }),
  label: varchar("label_name", { length: 255 }),
  type: varchar("type", { length: 50 }), // single, album-track, freestyle, diss
  youtubeUrl: text("youtube_url"),
  spotifyUrl: text("spotify_url"),
  description: text("description"),
  historicalContext: text("historical_context"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── ALBUMS ───
export const albums = pgTable("albums", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  artistId: integer("artist_id").references(() => artists.id),
  releaseDate: varchar("release_date", { length: 50 }),
  type: varchar("type", { length: 50 }), // Album, EP, Mixtape
  label: varchar("label_name", { length: 255 }),
  producer: varchar("producer", { length: 255 }),
  language: varchar("language", { length: 100 }),
  description: text("description"),
  trackCount: integer("track_count"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── SCENES ───
export const scenes = pgTable("scenes", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  city: varchar("city", { length: 255 }),
  state: varchar("state", { length: 255 }),
  region: varchar("region", { length: 255 }),
  period: varchar("period", { length: 100 }),
  languages: text("languages"),
  description: text("description"),
  origin: text("origin"),
  evolution: text("evolution"),
  keyArtists: text("key_artists"),
  keyEvents: text("key_events"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── MOVEMENTS ───
export const movements = pgTable("movements", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  period: varchar("period", { length: 100 }),
  region: varchar("region", { length: 255 }),
  description: text("description"),
  origin: text("origin"),
  socialContext: text("social_context"),
  impact: text("impact"),
  keyArtists: text("key_artists"),
  keyEvents: text("key_events"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── TIMELINE EVENTS ───
export const timelineEvents = pgTable("timeline_events", {
  id: serial("id").primaryKey(),
  date: varchar("date", { length: 50 }).notNull(),
  year: integer("year").notNull(),
  title: varchar("title", { length: 500 }).notNull(),
  type: varchar("type", { length: 100 }), // ORIGIN, ARTIST, SONG, etc.
  location: varchar("location", { length: 255 }),
  description: text("description"),
  whyItMatters: text("why_it_matters"),
  confidence: varchar("confidence", { length: 50 }).default("VERIFIED"),
  era: varchar("era", { length: 50 }),
  category: varchar("category", { length: 100 }),
  relatedArtistId: integer("related_artist_id").references(() => artists.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── BEEFS ───
export const beefs = pgTable("beefs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  participants: text("participants"),
  startDate: varchar("start_date", { length: 50 }),
  endDate: varchar("end_date", { length: 50 }),
  trigger: text("trigger_event"),
  status: varchar("status", { length: 100 }), // Active, Resolved, Historical
  type: varchar("type", { length: 100 }), // BEEF, DISS, DISAGREEMENT
  timeline: jsonb("timeline"), // [{date, event, description}]
  tracks: text("tracks"),
  context: text("context"),
  resolution: text("resolution"),
  confidence: varchar("confidence", { length: 50 }).default("WELL SUPPORTED"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── BATTLES ───
export const battles = pgTable("battles", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  participants: text("participants"),
  date: varchar("date", { length: 50 }),
  venue: varchar("venue", { length: 255 }),
  city: varchar("city", { length: 255 }),
  league: varchar("league", { length: 255 }),
  format: varchar("format", { length: 100 }),
  result: text("result"),
  description: text("description"),
  videoUrl: text("video_url"),
  confidence: varchar("confidence", { length: 50 }).default("VERIFIED"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── LABELS ───
export const labels = pgTable("labels", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  founded: varchar("founded", { length: 50 }),
  founders: text("founders"),
  city: varchar("city", { length: 255 }),
  parentCompany: varchar("parent_company", { length: 255 }),
  description: text("description"),
  artists: text("artists_list"),
  status: varchar("status", { length: 100 }),
  websiteUrl: text("website_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── CREWS ───
export const crews = pgTable("crews", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  founded: varchar("founded", { length: 50 }),
  founders: text("founders"),
  city: varchar("city", { length: 255 }),
  members: text("members"),
  formerMembers: text("former_members"),
  description: text("description"),
  scene: varchar("scene", { length: 255 }),
  status: varchar("status", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── CREATORS (media/journalists) ───
export const creators = pgTable("creators", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  platform: varchar("platform", { length: 255 }),
  startDate: varchar("start_date", { length: 50 }),
  focus: text("focus"),
  description: text("description"),
  youtubeUrl: text("youtube_url"),
  instagramUrl: text("instagram_url"),
  websiteUrl: text("website_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── EVENTS ───
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 500 }).notNull(),
  date: varchar("date", { length: 50 }),
  venue: varchar("venue", { length: 255 }),
  city: varchar("city", { length: 255 }),
  type: varchar("type", { length: 100 }), // Concert, Festival, Show, Competition
  description: text("description"),
  artists: text("artists_list"),
  historicalImportance: text("historical_importance"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── RELATIONSHIPS (knowledge graph) ───
export const relationships = pgTable("relationships", {
  id: serial("id").primaryKey(),
  sourceType: varchar("source_type", { length: 100 }).notNull(),
  sourceId: integer("source_id").notNull(),
  targetType: varchar("target_type", { length: 100 }).notNull(),
  targetId: integer("target_id").notNull(),
  relationshipType: varchar("relationship_type", { length: 100 }).notNull(),
  description: text("description"),
  period: varchar("period", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── SOURCES ───
export const sources = pgTable("sources", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  url: text("url"),
  type: varchar("type", { length: 100 }), // Primary, Secondary, Community
  tier: integer("tier").default(5),
  publication: varchar("publication", { length: 255 }),
  date: varchar("date", { length: 50 }),
  entityType: varchar("entity_type", { length: 100 }),
  entityId: integer("entity_id"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ─── FEATURED STORIES ───
export const stories = pgTable("stories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 500 }).notNull(),
  subtitle: text("subtitle"),
  content: text("content"),
  chapter: integer("chapter"),
  era: varchar("era", { length: 100 }),
  imageUrl: text("image_url"),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});
