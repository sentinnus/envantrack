import { refreshUntouchedLegacyDemo, seedIfEmpty } from './seed.js';

const DB_KEY = 'envantrack_v2';

export const storage = {
  read() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  },

  write(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
    return data;
  },

  init() {
    let db = this.read();
    if (!db) {
      db = { assets: [], movements: [], maintenance: [], checklists: {} };
    }
    if (!db.checklists) db.checklists = {};
    const refreshedDemo = refreshUntouchedLegacyDemo(db);
    if (refreshedDemo) {
      this.write(refreshedDemo);
      return refreshedDemo;
    }
    const seeded = seedIfEmpty(db);
    if (seeded) {
      this.write(seeded);
      return seeded;
    }
    return db;
  },

  getAssets() {
    const db = this.init();
    return db.assets || [];
  },

  saveAssets(assets) {
    const db = this.init();
    db.assets = assets;
    return this.write(db).assets;
  },

  getMovements() {
    const db = this.init();
    return db.movements || [];
  },

  saveMovements(movements) {
    const db = this.init();
    db.movements = movements;
    return this.write(db).movements;
  },

  getMaintenance() {
    const db = this.init();
    return db.maintenance || [];
  },

  saveMaintenance(maintenance) {
    const db = this.init();
    db.maintenance = maintenance;
    return this.write(db).maintenance;
  }
};
