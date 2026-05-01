function toTime(value) {
  const t = new Date(value).getTime();
  return Number.isFinite(t) ? t : NaN;
}

function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function getOverdueTasks(tasks, now = Date.now()) {
  return (tasks || []).filter((task) => {
    if (!task?.dueDate) return false;
    if (task.status === "completed") return false;
    const due = toTime(task.dueDate);
    return Number.isFinite(due) && due < now;
  });
}

export function getTaskCounts(tasks, now = Date.now()) {
  const list = tasks || [];
  const total = list.length;
  const completed = list.filter((t) => t?.status === "completed").length;
  const pending = list.filter((t) => t?.status === "pending").length;
  const inProgress = list.filter((t) => t?.status === "in-progress").length;
  const overdue = getOverdueTasks(list, now).length;

  return { total, completed, pending, inProgress, overdue, open: total - completed };
}

export function getOnTimeCompletionRate(tasks) {
  const list = tasks || [];
  const completedWithDue = list.filter((t) => t?.status === "completed" && t?.dueDate);

  const onTimeCompleted = completedWithDue.filter((t) => {
    const due = toTime(t.dueDate);
    const done = toTime(t.updatedAt || t.createdAt || Date.now());
    return Number.isFinite(due) && Number.isFinite(done) && done <= due;
  });

  return completedWithDue.length ? onTimeCompleted.length / completedWithDue.length : 0;
}

export function getWeeklyCompletionData(tasks, now = Date.now(), days = 7) {
  const labels = [];
  const completedData = Array(days).fill(0);

  const todayStart = startOfDay(now);
  for (let i = days - 1; i >= 0; i--) {
    const dayTs = todayStart - i * 24 * 60 * 60 * 1000;
    labels.push(new Date(dayTs).toLocaleDateString("en-US", { weekday: "short" }));
  }

  (tasks || []).forEach((task) => {
    if (task?.status !== "completed") return;
    const done = toTime(task.updatedAt || task.createdAt);
    if (!Number.isFinite(done)) return;

    const diffDays = Math.floor((todayStart - startOfDay(done)) / (24 * 60 * 60 * 1000));
    if (diffDays >= 0 && diffDays < days) {
      completedData[days - 1 - diffDays] += 1;
    }
  });

  return { labels, completedData };
}

