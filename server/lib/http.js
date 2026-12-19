export function cors(req, res) {
  const origin = process.env.CLIENT_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.status(204).end(); return true; }
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  return false;
}
export function send(res, status, data) { res.status(status).json(data); }
export function methodNotAllowed(res) { send(res, 405, { error: "Method not allowed." }); }
