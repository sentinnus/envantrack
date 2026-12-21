import { storage } from './storage.js';

export const InventoryRepository = {
  async listAssets() {
    const db = storage.init();
    return db.assets || [];
  },
  async saveAsset(asset) {
    const db = storage.init();
    const assets = [...(db.assets || []), asset];
    db.assets = assets;
    storage.write(db);
    return asset;
  },
  async updateAsset(id, data) {
    const db = storage.init();
    db.assets = (db.assets || []).map((a) => (a.id === id ? { ...a, ...data } : a));
    storage.write(db);
    return db.assets.find((a) => a.id === id);
  },
  async deleteAsset(id) {
    const db = storage.init();
    db.assets = (db.assets || []).filter((a) => a.id !== id);
    storage.write(db);
  },
  async listMovements() {
    const db = storage.init();
    return db.movements || [];
  },
  async addMovement(movement) {
    const db = storage.init();
    db.movements = [...(db.movements || []), movement];
    storage.write(db);
    return movement;
  },
  async listMaintenance() {
    const db = storage.init();
    return db.maintenance || [];
  },
  async addMaintenance(item) {
    const db = storage.init();
    db.maintenance = [...(db.maintenance || []), item];
    storage.write(db);
    return item;
  }
};
