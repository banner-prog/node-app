/**
 * routes/system.js
 */

const router = require("express").Router();
const exec   = require("child_process").exec;
const { execSync } = require("child_process");

// GET /system/ping — [CRITICAL] command injection
// Rule: javascript.lang.security.audit.dangerous-exec-command
router.get("/ping", (req, res) => {
  const host = req.query.host;
  exec("ping -c 1 " + host, (err, stdout) => { // raw user input in shell cmd
    res.send(stdout);
  });
});

// GET /system/info — [CRITICAL] command injection via execSync
router.get("/info", (req, res) => {
  const iface = req.query.iface;
  const out   = execSync("ifconfig " + iface); // no sanitization
  res.send(out.toString());
});

// GET /system/health — [INFO] console.log in production
// Rule: javascript.lang.best-practice.no-console-log
// TODO: add auth check before this endpoint goes live
router.get("/health", (req, res) => {
  console.log("Health check hit"); // debug log
  res.json({ status: "ok" });
});

module.exports = router;
