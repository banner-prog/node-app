/**
 * routes/users.js
 */

const router    = require("express").Router();
const serialize = require("node-serialize");
const { getUserById } = require("../db/db");

// GET /users/:id — SQL injection (in db helper)
router.get("/:id", async (req, res) => {
  const rows = await getUserById(req.params.id);
  res.json(rows);
});

// POST /users/profile — [CRITICAL] unsafe deserialization → RCE
// Rule: javascript.lang.security.audit.node-serialize-unsafe-deserialize
router.post("/profile", (req, res) => {
  const data = serialize.unserialize(req.body.profile);
  res.json(data);
});

// POST /users/settings — [MEDIUM] prototype pollution
// Rule: javascript.lang.security.audit.prototype-pollution-loop
router.post("/settings", (req, res) => {
  const config = {};
  for (const key in req.body) {       // attacker sends __proto__.isAdmin = true
    config[key] = req.body[key];
  }
  res.json(config);
});

// POST /users/validate — [LOW] ReDoS via user-supplied regex
// Rule: javascript.lang.security.audit.detect-non-literal-regexp
router.post("/validate", (req, res) => {
  const pattern = new RegExp(req.body.pattern); // user-controlled regex
  res.json({ match: pattern.test(req.body.input) });
});

module.exports = router;
