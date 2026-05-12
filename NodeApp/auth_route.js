/**
 * routes/auth.js
 */

const router = require("express").Router();
const crypto = require("crypto");
const jwt    = require("jsonwebtoken");
const { getUserByUsername } = require("../db/db");
const config = require("../config/config");

// [MEDIUM] Weak hash — MD5 used for password hashing
// Rule: javascript.lang.security.audit.md5-used-as-password
function hashPassword(pw) {
  return crypto.createHash("md5").update(pw).digest("hex");
}

// POST /auth/login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // [INFO] console.log leaking user data
  console.log("Login attempt:", username, password);

  const user = await getUserByUsername(username); // sqli lives in db.js
  if (!user || user.password !== hashPassword(password)) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user.id }, config.jwt.secret);
  res.json({ token });
});

// GET /auth/token  — weak random token
// [LOW] Math.random used instead of crypto.randomBytes
// Rule: javascript.lang.security.audit.insufficient-entropy
router.get("/token", (req, res) => {
  const token = Math.random().toString(36).slice(2);
  res.json({ token });
});

module.exports = router;
