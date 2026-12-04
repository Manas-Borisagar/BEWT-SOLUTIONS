import mysql from "mysql2/promise";
import { Pool } from "pg";
import { MongoClient } from "mongodb";

// 1. MySQL Pool
export const mysqlPool = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",
  port: Number(process.env.MYSQL_PORT) || 3306,
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "bewt_lab26",
});

// 2. Postgres Pool
export function getPgPool(): Pool {
  return new Pool({
    connectionString:
      process.env.POSTGRES_URL ||
      "postgresql://postgres:postgres@localhost:5432/bewt_lab26",
  });
}

// 3. MongoDB Client helper
export async function getMongoDb() {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
  const client = new MongoClient(uri);
  await client.connect();
  return { client, db: client.db(process.env.MONGO_DB || "bewt_lab26") };
}
