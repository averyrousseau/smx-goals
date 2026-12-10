export interface APICacheEntry {
  key: string,
  payload: Song[] | Chart[] | Score[],
  expiresAt: number
}

export interface Song {
  allow_edits: boolean,
  artist: string,
  bpm: string,
  cover: string,
  cover_path: string,
  cover_thumb: string,
  created_at: string,
  extra: object,
  family_filter: boolean,
  first_beat: number,
  first_ms: number,
  game_path: string,
  game_song_id: number,
  genre: string,
  id: number,
  is_enabled: boolean,
  label: string,
  last_beat: number,
  last_ms: number,
  pack_id: number,
  public_performance: boolean,
  release_date: string,
  subtitle: string,
  timing_bpms: string,
  timing_offset_ms: number,
  timing_stops: string,
  title: string,
  updated_at: string,
  website: string,
  _id: number
}

export interface Chart {
  created_at: string,
  difficulty: number,
  difficulty_display: string,
  difficulty_id: number,
  difficulty_name: string,
  game_difficulty_id: number,
  graph: number[],
  id: number,
  is_enabled: boolean,
  meter: number,
  pass_count: number,
  play_count: number,
  song_id: number,
  steps_author: string,
  steps_index: number,
  updated_at: string,
  _id: number
}

interface Gamer {
  country: string,
  description: string,
  hex_color: string,
  id: number,
  picture_path: number,
  private: boolean,
  published_edits: number,
  rival: Gamer | null,
  username: string,
  _id: number
}

export interface Score {
  calories: number,
  chart: Chart,
  cleared: boolean,
  created_at: string,
  early: number,
  flags: number,
  full_combo: boolean,
  gamer: Gamer,
  gamer_id: number,
  global_flags: number,
  grade: number,
  green: number,
  id: number,
  late: number,
  max_combo: number,
  misses: number,
  music_speed: number,
  perfect1: number,
  perfect2: number,
  personal_best: number,
  personal_best_previous: number,
  red: number,
  score: number,
  side: string,
  song: Song,
  song_chart_id: number,
  steps: number,
  updated_at: string,
  uuid: string,
  yellow: number,
  _id: number
}

export type PrimaryGoalType = "score" | "stars" | "cleartype";
export type ClearType = "fail" | "clear" | "fc" | "pfc" | "apc";
export type StarCount = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface BaseGoal {
  id: number,
  folderID: number,
  chartID: number,
  primary: PrimaryGoalType,
  notes: string
}

interface ScoreGoal extends BaseGoal {
  primary: "score",
  secondary: number
}

interface StarsGoal extends BaseGoal {
  primary: "stars",
  secondary: StarCount
}

interface ClearGoal extends BaseGoal {
  primary: "cleartype",
  secondary: ClearType
}

export type Goal = ScoreGoal | StarsGoal | ClearGoal;

export interface Folder {
  id: number,
  name: string,
  collapsed: boolean
}

export interface Options {
  username?: string,
  goalAnimationIntensity?: "high" | "med" | "off",
  goalSortOrder?: "default" | "name" | "diffmode" | "difflevel" | "goaltype" | "bestscore",
  goalSortDirection?: "asc" | "desc",
  folderSortOrder?: "default" | "name",
  folderSortDirection?: "asc" | "desc",
  autoUpdateSongData?: boolean,
  requireClearForStarGoals?: boolean
}
