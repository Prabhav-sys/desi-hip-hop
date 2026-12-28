// Row types for the Supabase tables (see supabase/schema.sql).
// Column names are snake_case, exactly as stored in Supabase.

export interface Artist {
  id: number;
  slug: string;
  stage_name: string;
  real_name: string | null;
  aliases: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  active_from: string | null;
  active_to: string | null;
  languages: string | null;
  genres: string | null;
  bio: string | null;
  career_timeline: { year: string; event: string; description: string }[] | string | null;
  category: string | null;
  image_url: string | null;
  spotify_url: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  documentation_score: number | null;
  created_at: string | null;
}

export interface Song {
  id: number;
  slug: string;
  title: string;
  artist_id: number | null;
  features: string | null;
  release_date: string | null;
  language: string | null;
  genre: string | null;
  producer: string | null;
  label_name: string | null;
  type: string | null;
  youtube_url: string | null;
  spotify_url: string | null;
  description: string | null;
  historical_context: string | null;
  created_at: string | null;
}

export interface Album {
  id: number;
  slug: string;
  title: string;
  artist_id: number | null;
  release_date: string | null;
  type: string | null;
  label_name: string | null;
  producer: string | null;
  language: string | null;
  description: string | null;
  track_count: number | null;
  image_url: string | null;
  created_at: string | null;
}

export interface Scene {
  id: number;
  slug: string;
  name: string;
  city: string | null;
  state: string | null;
  region: string | null;
  period: string | null;
  languages: string | null;
  description: string | null;
  origin: string | null;
  evolution: string | null;
  key_artists: string | null;
  key_events: string | null;
  created_at: string | null;
}

export interface Movement {
  id: number;
  slug: string;
  name: string;
  period: string | null;
  region: string | null;
  description: string | null;
  origin: string | null;
  social_context: string | null;
  impact: string | null;
  key_artists: string | null;
  key_events: string | null;
  created_at: string | null;
}

export interface TimelineEvent {
  id: number;
  date: string;
  year: number;
  title: string;
  type: string | null;
  location: string | null;
  description: string | null;
  why_it_matters: string | null;
  confidence: string | null;
  era: string | null;
  category: string | null;
  related_artist_id: number | null;
  created_at: string | null;
}

export interface Beef {
  id: number;
  slug: string;
  title: string;
  participants: string | null;
  start_date: string | null;
  end_date: string | null;
  trigger_event: string | null;
  status: string | null;
  type: string | null;
  timeline: unknown;
  tracks: string | null;
  context: string | null;
  resolution: string | null;
  confidence: string | null;
  created_at: string | null;
}

export interface Battle {
  id: number;
  slug: string;
  title: string;
  participants: string | null;
  date: string | null;
  venue: string | null;
  city: string | null;
  league: string | null;
  format: string | null;
  result: string | null;
  description: string | null;
  video_url: string | null;
  confidence: string | null;
  created_at: string | null;
}

export interface Label {
  id: number;
  slug: string;
  name: string;
  founded: string | null;
  founders: string | null;
  city: string | null;
  parent_company: string | null;
  description: string | null;
  artists_list: string | null;
  status: string | null;
  website_url: string | null;
  created_at: string | null;
}

export interface Crew {
  id: number;
  slug: string;
  name: string;
  founded: string | null;
  founders: string | null;
  city: string | null;
  members: string | null;
  former_members: string | null;
  description: string | null;
  scene: string | null;
  status: string | null;
  created_at: string | null;
}

export interface Creator {
  id: number;
  slug: string;
  name: string;
  platform: string | null;
  start_date: string | null;
  focus: string | null;
  description: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  website_url: string | null;
  created_at: string | null;
}

export interface Story {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  content: string | null;
  chapter: number | null;
  era: string | null;
  image_url: string | null;
  published: boolean | null;
  created_at: string | null;
}
