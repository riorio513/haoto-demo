"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { CareLog, CareType, Plant, PlantNote, Profile } from "@/lib/types";

type PlantInput = {
  name: string;
  photo_urls: string[];
  pot_raw_text: string | null;
  soil_raw_text: string | null;
  sun_exposure: Plant["sun_exposure"];
  notes: string | null;
};

type DemoContextValue = {
  loggedIn: boolean;
  login: () => void;
  logout: () => void;
  profile: Profile;
  updateProfile: (patch: Partial<Profile>) => void;
  plants: Plant[];
  addPlant: (input: PlantInput) => Plant;
  updatePlant: (id: string, input: PlantInput) => void;
  deletePlant: (id: string) => void;
  careLogs: CareLog[];
  addCareLog: (plantId: string, type: CareType) => void;
  notes: PlantNote[];
  addNote: (plantId: string, text: string) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

function todayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function timeString() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [profile, setProfile] = useState<Profile>({
    prefecture: null,
    city: null,
    sun_direction: null,
    level: null,
  });
  const [plants, setPlants] = useState<Plant[]>([]);
  const [careLogs, setCareLogs] = useState<CareLog[]>([]);
  const [notes, setNotes] = useState<PlantNote[]>([]);

  const login = useCallback(() => setLoggedIn(true), []);
  const logout = useCallback(() => {
    setLoggedIn(false);
    setProfile({ prefecture: null, city: null, sun_direction: null, level: null });
    setPlants([]);
    setCareLogs([]);
    setNotes([]);
  }, []);

  const updateProfile = useCallback((patch: Partial<Profile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const addPlant = useCallback((input: PlantInput) => {
    const plant: Plant = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      ...input,
    };
    setPlants((prev) => [plant, ...prev]);
    return plant;
  }, []);

  const updatePlant = useCallback((id: string, input: PlantInput) => {
    setPlants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...input } : p))
    );
  }, []);

  const deletePlant = useCallback((id: string) => {
    setPlants((prev) => prev.filter((p) => p.id !== id));
    setCareLogs((prev) => prev.filter((l) => l.plant_id !== id));
    setNotes((prev) => prev.filter((n) => n.plant_id !== id));
  }, []);

  const addCareLog = useCallback((plantId: string, type: CareType) => {
    setCareLogs((prev) => [
      {
        id: crypto.randomUUID(),
        plant_id: plantId,
        type,
        logged_at: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const addNote = useCallback((plantId: string, text: string) => {
    const noteDate = todayDateString();
    const entry = `${timeString()} ${text.trim()}`;
    setNotes((prev) => {
      const existing = prev.find(
        (n) => n.plant_id === plantId && n.note_date === noteDate
      );
      if (existing) {
        return prev.map((n) =>
          n === existing
            ? { ...n, content: `${n.content}\n\n${entry}` }
            : n
        );
      }
      return [
        {
          id: crypto.randomUUID(),
          plant_id: plantId,
          note_date: noteDate,
          content: entry,
        },
        ...prev,
      ];
    });
  }, []);

  const value = useMemo(
    () => ({
      loggedIn,
      login,
      logout,
      profile,
      updateProfile,
      plants,
      addPlant,
      updatePlant,
      deletePlant,
      careLogs,
      addCareLog,
      notes,
      addNote,
    }),
    [
      loggedIn,
      login,
      logout,
      profile,
      updateProfile,
      plants,
      addPlant,
      updatePlant,
      deletePlant,
      careLogs,
      addCareLog,
      notes,
      addNote,
    ]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
