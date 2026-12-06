import { pool } from "./db.js";

export async function getUser(id) {
  const { rows } = await pool.query("SELECT id, email, name FROM users WHERE id = $1", [id]);
  return rows[0] ?? null;
}
