import React, { useEffect, useState } from "react";
import { getTasks } from "../services/tasksApi";
import { toastError } from "../utils/toast";
import { getErrorMessage } from "../utils/httpError";
import PageHeader from "../components/layout/PageHeader";
import TaskCalendar from "../components/TaskCalendar";
import Loader from "../components/ui/Loader";

export default function CalendarPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data.tasks || []);
      } catch (err) {
        toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  return (
    <div className="stack">
      <PageHeader 
        title="Task Calendar" 
        subtitle="Visualize your deadlines and manage your schedule effectively."
      />
      
      {loading ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: "60vh" }}>
          <Loader />
        </div>
      ) : (
        <TaskCalendar tasks={tasks} />
      )}
    </div>
  );
}
