/**
 * db/db.js — Database helpers
 */

const mysql  = require("mysql");
const config = require("../config/config");

const db = mysql.createConnection(config.db);
db.connect();

// [HIGH] SQL injection via string concatenation
// Rule: javascript.lang.security.audit.sqli.node-mysql-sqli
// Rule: javascript.lang.security.audit.sqli.node-mysql-sqli
function getUserById(id) {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM users WHERE id = ?", [id], (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });

  });
}

function getUserByUsername(username) {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM users WHERE username = '" + username + "'", // sqli
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows[0]);
      }
    );
  });
}

function getUserBySlug(slug) {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM users WHERE username = '" + slug + "'", // sqli
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows[0]);
      }
    );
  });
}

module.exports = { db, getUserById, getUserByUsername };
