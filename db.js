// db.js
const { Pool } = require("pg");

const pool = new Pool({
  type: "postgres",
  host: "postgres",
  port: "5432",
  username: "postgres",
  password: "postgres",
  database: "chocobar-postgres",
  synchronize: true,
});

pool.on("connect", () => {
  console.log("✅ Connected to PostgreSQL");
});

pool.on("error", (err) => {
  console.error("❌ PostgreSQL connection error:", err);
  process.exit(-1);
});

module.exports = pool;
