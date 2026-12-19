const params = new URLSearchParams(location.search);
const taskId = params.get("id");
const form = document.getElementById("taskForm");
const feedback = document.getElementById("feedback");
const subjectSelect = document.getElementById("subject_id");
const saveButton = document.getElementById("saveButton");
function showError(id, message) { document.getElementById(id).textContent = message || ""; }
async function init() {
  try {
    const subjects = await StudyTrackAPI.listSubjects();
    subjectSelect.innerHTML = '<option value="">Choose a subject</option>' + subjects.map(s => `<option value="${s.subject_id}">${String(s.subject_name).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}</option>`).join("");
    if (taskId) {
      document.getElementById("formTitle").textContent = "Edit Task";
      saveButton.textContent = "Update Task";
      const task = await StudyTrackAPI.getTask(taskId);
      subjectSelect.value = task.subject_id;
      form.task_title.value = task.task_title;
      form.description.value = task.description || "";
      form.due_date.value = task.due_date ? String(task.due_date).slice(0,10) : "";
      form.status.value = task.status;
    }
  } catch (e) { feedback.textContent = e.message; feedback.className = "message error"; }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  showError("subjectError", ""); showError("titleError", "");
  const body = {
    subject_id: Number(form.subject_id.value),
    task_title: form.task_title.value.trim(),
    description: form.description.value.trim(),
    due_date: form.due_date.value || null,
    status: form.status.value
  };
  let valid = true;
  if (!body.subject_id) { showError("subjectError", "Please choose a subject."); valid = false; }
  if (!body.task_title) { showError("titleError", "Please enter a task title."); valid = false; }
  else if (body.task_title.length > 150) { showError("titleError", "Title must be 150 characters or fewer."); valid = false; }
  if (!valid) return;
  saveButton.disabled = true; saveButton.textContent = "Saving…";
  feedback.textContent = "";
  try {
    if (taskId) await StudyTrackAPI.updateTask(taskId, body);
    else await StudyTrackAPI.createTask(body);
    location.href = "list.html";
  } catch (err) {
    feedback.textContent = err.message; feedback.className = "message error";
    saveButton.disabled = false; saveButton.textContent = taskId ? "Update Task" : "Save Task";
  }
});
init();
