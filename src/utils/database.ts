// src/utils/database.ts
// SQLite via expo-sqlite — used as a structured cache / search index
import * as SQLite from 'expo-sqlite';
import { Course } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export const getDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('eduguide.db');
    await initDb(db);
  }
  return db;
};

const initDb = async (database: SQLite.SQLiteDatabase): Promise<void> => {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      code TEXT NOT NULL,
      credits INTEGER NOT NULL DEFAULT 3,
      lecturer TEXT NOT NULL,
      notes TEXT DEFAULT '',
      semester INTEGER DEFAULT 1,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);
};

// ─── Sync from AsyncStorage into SQLite ─────────────────────────────────────

export const syncCoursesToDb = async (courses: Course[]): Promise<void> => {
  try {
    const database = await getDb();
    await database.withTransactionAsync(async () => {
      await database.execAsync('DELETE FROM courses');
      for (const c of courses) {
        await database.runAsync(
          `INSERT INTO courses (id, name, code, credits, lecturer, notes, semester, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [c.id, c.name, c.code, c.credits, c.lecturer, c.notes, c.semester ?? 1, c.createdAt, c.updatedAt]
        );
      }
    });
  } catch (e) {
    console.warn('syncCoursesToDb warning:', e);
    // Non-fatal; AsyncStorage remains the source of truth
  }
};

// ─── Full-text search using SQLite LIKE ─────────────────────────────────────

export const searchCoursesInDb = async (query: string): Promise<Course[]> => {
  try {
    const database = await getDb();
    const pattern = `%${query}%`;
    const rows = await database.getAllAsync<Course>(
      `SELECT * FROM courses
       WHERE name LIKE ? OR lecturer LIKE ? OR code LIKE ? OR notes LIKE ?
       ORDER BY name ASC`,
      [pattern, pattern, pattern, pattern]
    );
    return rows;
  } catch (e) {
    console.warn('searchCoursesInDb warning:', e);
    return [];
  }
};

// ─── Filter by credits ───────────────────────────────────────────────────────

export const filterByCreditInDb = async (credits: number): Promise<Course[]> => {
  try {
    const database = await getDb();
    const rows = await database.getAllAsync<Course>(
      'SELECT * FROM courses WHERE credits = ? ORDER BY name ASC',
      [credits]
    );
    return rows;
  } catch (e) {
    console.warn('filterByCreditInDb warning:', e);
    return [];
  }
};

export const closeDb = async (): Promise<void> => {
  if (db) {
    await db.closeAsync();
    db = null;
  }
};
