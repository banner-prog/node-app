/**
 * config/config.js
 * [MEDIUM] Hardcoded secrets
 * Rule: generic.secrets.security.detected-generic-secret
 */

module.exports = {
  db: {
    host:     "localhost",
    user:     "root",
    password: "SuperSecret123!", // hardcoded DB password
    database: "app",
  },
  jwt: {
    secret: "hardcoded_jwt_secret_abc123!", // hardcoded JWT secret
  },
  aws: {
    accessKeyId:     "AKIAIOSFODNN7EXAMPLE",  // hardcoded AWS key
    secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
  },
};
