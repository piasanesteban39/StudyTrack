import db from "../lib/db.js";
import { cors, send, methodNotAllowed } from "../lib/http.js";
export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== "GET") return methodNotAllowed(res);
  try {
    const result = await db.query("SELECT subject_id, subject_name, subject_code FROM subjects ORDER BY subject_name");
    return send(res, 200, result.rows);
  } catch (error) {
    console.error("Subjects API error:", error);
    return send(res, 500, { error: "Unable to load subjects." });
  }
}
