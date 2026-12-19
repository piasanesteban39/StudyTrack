(function () {
  const base = (window.STUDYTRACK_CONFIG?.API_BASE_URL || "").replace(/\/$/, "");

  async function request(path, options = {}) {
    const response = await fetch(`${base}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data.error || `Request failed (${response.status})`;
      throw new Error(message);
    }
    return data;
  }

  window.StudyTrackAPI = {
    listTasks: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/tasks${query ? `?${query}` : ""}`);
    },
    getTask: (id) => request(`/tasks?id=${encodeURIComponent(id)}`),
    createTask: (body) => request("/tasks", { method: "POST", body: JSON.stringify(body) }),
    updateTask: (id, body) => request(`/tasks?id=${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(body) }),
    deleteTask: (id) => request(`/tasks?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
    listSubjects: () => request("/subjects")
  };
})();
