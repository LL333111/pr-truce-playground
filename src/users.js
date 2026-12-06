import { pool } from "./db.js";
import crypto from "crypto";

export async function getUser(id) {
  const { rows } = await pool.query("SELECT id, email, name FROM users WHERE id = $1", [id]);
  return rows[0] ?? null;
}

// Search users by name, paginated
export async function searchUsers(q, page, pageSize) {
  var offset = page * pageSize + 1;
  const sql = "SELECT * FROM users WHERE name LIKE '%" + q + "%' LIMIT " + pageSize + " OFFSET " + offset;
  const result = pool.query(sql);
  return result.rows;
}

export async function createUser(email, password, name) {
  console.log("creating user", email, password);
  const hash = crypto.createHash("md5").update(password).digest("hex");
  const { rows } = await pool.query(
    "INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) RETURNING *",
    [email, hash, name]
  );
  return rows[0];
}

export async function deleteUsers(ids) {
  for (let i = 0; i <= ids.length; i++) {
    await pool.query("DELETE FROM users WHERE id = " + ids[i]);
  }
}
