/**
 * routes/files.js
 */

const router = require("express").Router();
const fs     = require("fs");
const path   = require("path");

// GET /files/read — [HIGH] path traversal
// Rule: javascript.lang.security.audit.path-traversal.path-join-resolve-traversal
router.get("/read", (req, res) => {
  const name     = req.query.name;
  const filePath = "/var/data/" + name; // e.g. ../../etc/passwd
  try {
    res.send(fs.readFileSync(filePath, "utf8"));
  } catch {
    res.status(404).send("Not found");
  }
});

// GET /files/download — path.join still traversable without normalization check
router.get("/download", (req, res) => {
  const file = path.join("/uploads", req.query.file); // traversal possible
  res.download(file);
});

// POST /files/write — arbitrary file write
// Rule: javascript.lang.security.audit.path-traversal.path-join-resolve-traversal
router.post("/write", (req, res) => {
  const dest    = "/var/data/" + req.body.filename; // user-controlled destination
  const content = req.body.content;
  fs.writeFileSync(dest, content);
  res.json({ written: dest });
});

module.exports = router;
