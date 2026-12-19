import db from "../lib/db.js";
import { cors, send, methodNotAllowed } from "../lib/http.js";
const allowed = ["Pending", "In Progress", "Completed"];
export default async function handler(req, res) {
  if (cors(req, res)) return;
  try {
    if (req.method === "GET") {
      const id = req.query.id;
      if (id) {
        const result = await db.query(
          `SELECT t.task_id, t.subject_id, t.task_title, t.description, t.due_date, t.status, t.created_at, s.subject_name
           FROM tasks t JOIN subjects s ON s.subject_id=t.subject_id WHERE t.task_id=$1`,
          [id]
        );
        if (!result.rowCount) return send(res, 404, { error: "Task not found." });
        return send(res, 200, result.rows[0]);
      }
      const values = [];
      let where = "";
      if (req.query.status) { values.push(req.query.status); where = `WHERE t.status=$${values.length}`; }
      const result = await db.query(
        `SELECT t.task_id, t.subject_id, t.task_title, t.description, t.due_date, t.status, t.created_at, s.subject_name
         FROM tasks t JOIN subjects s ON s.subject_id=t.subject_id ${where} ORDER BY t.due_date NULLS LAST, t.task_id DESC`,
        values
      );
      return send(res, 200, result.rows);
    }
    if (req.method === "POST") {
      const { subject_id, task_title, description = "", due_date = null, status = "Pending" } = req.body || {};
      if (!Number.isInteger(Number(subject_id)) || !String(task_title || "").trim() || String(task_title).trim().length > 150 || !allowed.includes(status))
        return send(res, 400, { error: "Enter a valid subject, task title (1–150 characters), and status." });
      const result = await db.query(
        "INSERT INTO tasks (subject_id,task_title,description,due_date,status) VALUES ($1,$2,$3,$4,$5) RETURNING task_id",
        [Number(subject_id), String(task_title).trim(), description, due_date || null, status]
      );
      return send(res, 201, { message: "Task created.", task_id: result.rows[0].task_id });
    }
    if (req.method === "PUT") {
      const id = req.query.id;
      const { subject_id, task_title, description = "", due_date = null, status } = req.body || {};
      if (!id || !Number.isInteger(Number(subject_id)) || !String(task_title || "").trim() || String(task_title).trim().length > 150 || !allowed.includes(status))
        return send(res, 400, { error: "Enter a valid task ID, subject, task title (1–150 characters), and status." });
      const result = await db.query(
        "UPDATE tasks SET subject_id=$1,task_title=$2,description=$3,due_date=$4,status=$5 WHERE task_id=$6 RETURNING task_id",
        [Number(subject_id), String(task_title).trim(), description, due_date || null, status, id]
      );
      if (!result.rowCount) return send(res, 404, { error: "Task not found." });
      return send(res, 200, { message: "Task updated." });
    }
    if (req.method === "DELETE") {
      const id = req.query.id;
      if (!id) return send(res, 400, { error: "Task ID is required." });
      const result = await db.query("DELETE FROM tasks WHERE task_id=$1 RETURNING task_id", [id]);
      if (!result.rowCount) return send(res, 404, { error: "Task not found." });
      return send(res, 200, { message: "Task deleted." });
    }
    return methodNotAllowed(res);
  } catch (error) {
    console.error("Tasks API error:", error);
    return send(res, 500, { error: "Server error. Check the API logs and database connection." });
  }
}
