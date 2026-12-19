const rows = document.getElementById("taskRows");
const feedback = document.getElementById("feedback");
let allTasks = [];

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function render() {
  const term = document.getElementById("search").value.trim().toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const filtered = allTasks.filter(t =>
    (`${t.task_title} ${t.subject_name || ""}`).toLowerCase().includes(term) &&
    (!status || t.status === status)
  );
  rows.innerHTML = filtered.map(t => `
    <tr>
      <td data-label="Task"><strong>${safe(t.task_title)}</strong></td>
      <td data-label="Subject">${safe(t.subject_name || "—")}</td>
      <td data-label="Due date">${t.due_date ? safe(new Date(t.due_date + "T00:00:00").toLocaleDateString()) : "—"}</td>
      <td data-label="Status"><span class="status ${t.status === "Completed" ? "done" : t.status === "In Progress" ? "doing" : "pending"}">${safe(t.status)}</span></td>
      <td data-label="Actions" class="row-actions"><a href="form.html?id=${encodeURIComponent(t.task_id)}">Edit</a><a href="detail.html?id=${encodeURIComponent(t.task_id)}">View</a><button class="text-button danger" data-delete="${safe(t.task_id)}">Delete</button></td>
    </tr>`).join("");
  document.getElementById("emptyState").hidden = filtered.length > 0;
}
async function load() {
  feedback.textContent = "Loading tasks…";
  feedback.className = "message";
  try {
    allTasks = await StudyTrackAPI.listTasks();
    document.getElementById("allCount").textContent = allTasks.length;
    document.getElementById("progressCount").textContent = allTasks.filter(t => t.status === "In Progress").length;
    document.getElementById("completedCount").textContent = allTasks.filter(t => t.status === "Completed").length;
    feedback.textContent = allTasks.length ? "" : "No task records yet.";
    render();
  } catch (e) {
    feedback.textContent = `${e.message}. Check that the backend is running and config.js has the correct API URL.`;
    feedback.className = "message error";
  }
}
document.getElementById("search").addEventListener("input", render);
document.getElementById("statusFilter").addEventListener("change", render);
rows.addEventListener("click", async e => {
  const id = e.target.dataset.delete;
  if (!id) return;
  if (!confirm("Delete this task? This action cannot be undone.")) return;
  try { await StudyTrackAPI.deleteTask(id); await load(); }
  catch (err) { alert(err.message); }
});
load();
