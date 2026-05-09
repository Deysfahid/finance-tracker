/* db.js — Simple JSON file-based database. No MongoDB needed! */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function getFilePath(collection) {
  return path.join(DATA_DIR, `${collection}.json`);
}

function readCollection(collection) {
  const file = getFilePath(collection);
  if (!fs.existsSync(file)) return [];
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return []; }
}

function writeCollection(collection, data) {
  fs.writeFileSync(getFilePath(collection), JSON.stringify(data, null, 2));
}

function newId() {
  return crypto.randomBytes(12).toString('hex');
}

const DB = {
  // Find all matching docs
  find(collection, query = {}) {
    let docs = readCollection(collection);
    for (const [key, val] of Object.entries(query)) {
      if (key === '$and') {
        val.forEach(cond => {
          docs = docs.filter(d => matchQuery(d, cond));
        });
      } else {
        docs = docs.filter(d => matchQuery(d, { [key]: val }));
      }
    }
    return docs;
  },

  findOne(collection, query = {}) {
    return this.find(collection, query)[0] || null;
  },

  findById(collection, id) {
    return readCollection(collection).find(d => d._id === id) || null;
  },

  insert(collection, doc) {
    const docs = readCollection(collection);
    const newDoc = { _id: newId(), ...doc, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    docs.push(newDoc);
    writeCollection(collection, docs);
    return newDoc;
  },

  updateById(collection, id, updates) {
    const docs = readCollection(collection);
    const idx = docs.findIndex(d => d._id === id);
    if (idx === -1) return null;
    docs[idx] = { ...docs[idx], ...updates, updatedAt: new Date().toISOString() };
    writeCollection(collection, docs);
    return docs[idx];
  },

  deleteById(collection, id) {
    const docs = readCollection(collection);
    const filtered = docs.filter(d => d._id !== id);
    writeCollection(collection, filtered);
    return docs.length !== filtered.length;
  },

  deleteMany(collection, predicate) {
    const docs = readCollection(collection);
    const filtered = typeof predicate === 'function'
      ? docs.filter(d => !predicate(d))
      : docs.filter(d => !matchQuery(d, predicate));
    const deleted = docs.length - filtered.length;
    writeCollection(collection, filtered);
    return deleted;
  },

  count(collection, query = {}) {
    return this.find(collection, query).length;
  }
};

function matchQuery(doc, query) {
  for (const [key, val] of Object.entries(query)) {
    if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
      // Handle operators like $gte, $lte
      if ('$gte' in val && !(new Date(doc[key]) >= new Date(val.$gte))) return false;
      if ('$lte' in val && !(new Date(doc[key]) <= new Date(val.$lte))) return false;
    } else {
      if (doc[key] !== val) return false;
    }
  }
  return true;
}

module.exports = DB;
