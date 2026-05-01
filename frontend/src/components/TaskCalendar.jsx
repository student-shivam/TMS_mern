import React, { useState, useMemo } from "react";
import "../styles/calendar.css";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function TaskCalendar({ tasks = [] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  // Tasks grouped by date string
  const taskMap = useMemo(() => {
    const map = {};
    tasks.forEach(task => {
      if (!task.dueDate) return;
      const d = new Date(task.dueDate);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!map[key]) map[key] = [];
      map[key].push(task);
    });
    return map;
  }, [tasks]);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date());

  const monthName = currentDate.toLocaleString("default", { month: "long" });

  const renderCells = () => {
    const cells = [];
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

    // Fill blank cells for start of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(<div key={`blank-${i}`} className="calendar-cell calendar-cell--other" />);
    }

    // Fill actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const cellKey = `${year}-${month}-${day}`;
      const dayTasks = taskMap[cellKey] || [];
      const isToday = todayKey === cellKey;

      cells.push(
        <div key={day} className={`calendar-cell ${isToday ? "calendar-cell--today" : ""}`}>
          <span className="calendar-date-num">{day}</span>
          <div className="calendar-events">
            {dayTasks.map(task => {
              const isOverdue = new Date(task.dueDate) < today && task.status !== "completed";
              const isCompleted = task.status === "completed";
              
              return (
                <div 
                  key={task._id} 
                  className={`calendar-task-tag ${isOverdue ? "calendar-task-tag--overdue" : ""} ${isCompleted ? "calendar-task-tag--completed" : ""}`}
                  title={`${task.title} (${task.status})`}
                >
                  {task.title}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return cells;
  };

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <h2>{monthName} {year}</h2>
        <div className="calendar-nav">
          <button className="btn btn-outline btn-sm" onClick={goToday}>Today</button>
          <button className="btn btn-outline btn-sm" onClick={prevMonth}>&larr;</button>
          <button className="btn btn-outline btn-sm" onClick={nextMonth}>&rarr;</button>
        </div>
      </div>
      
      <div className="calendar-grid">
        {DAYS.map(d => (
          <div key={d} className="calendar-day-label">{d}</div>
        ))}
        {renderCells()}
      </div>
    </div>
  );
}
