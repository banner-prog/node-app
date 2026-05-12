/**
 * index.js — Entry point
 * DO NOT run in production.
 */

const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes    = require("./routes/auth");
const userRoutes    = require("./routes/users");
const fileRoutes    = require("./routes/files");
const systemRoutes  = require("./routes/system");

app.use("/auth",   authRoutes);
app.use("/users",  userRoutes);
app.use("/files",  fileRoutes);
app.use("/system", systemRoutes);

// [INFO] console.log left in production
// Rule: javascript.lang.best-practice.no-console-log
app.listen(3000, () => console.log("Server started on :3000"));
