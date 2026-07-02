export type SunDirection = "南" | "東" | "西" | "北" | "不明";
export type CareLevel = "初心者" | "初級" | "中級" | "上級" | "プロ";
export type CareType = "water" | "liquid" | "solid";
export type SunExposure = "日向" | "半日陰" | "日陰" | "生育ライト下";

export type Profile = {
  prefecture: string | null;
  city: string | null;
  sun_direction: SunDirection | null;
  level: CareLevel | null;
};

export type Plant = {
  id: string;
  name: string;
  photo_urls: string[];
  pot_raw_text: string | null;
  soil_raw_text: string | null;
  sun_exposure: SunExposure | null;
  notes: string | null;
  created_at: string;
};

export type CareLog = {
  id: string;
  plant_id: string;
  type: CareType;
  logged_at: string;
};

export type PlantNote = {
  id: string;
  plant_id: string;
  note_date: string;
  content: string;
};
