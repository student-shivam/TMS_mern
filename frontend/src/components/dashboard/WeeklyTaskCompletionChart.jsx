import { useMemo } from "react";
import { Bar } from "react-chartjs-2";

import "./chartjs";
import { Card, CardContent } from "../ui/Card";
import Skeleton from "../ui/Skeleton";
import { getWeeklyCompletionData } from "./taskAnalytics";

export default function WeeklyTaskCompletionChart({ tasks = [], loading = false }) {
  const barData = useMemo(() => {
    const { labels, completedData } = getWeeklyCompletionData(tasks);
    return {
      labels,
      datasets: [
        {
          label: "Tasks Completed",
          data: completedData,
          backgroundColor: "rgba(16, 185, 129, 0.6)",
          borderColor: "rgba(16, 185, 129, 1)",
          borderWidth: 1,
          borderRadius: 4,
        },
      ],
    };
  }, [tasks]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
    }),
    []
  );

  return (
    <Card className="dashboard-chart-card">
      <CardContent>
        <h3 className="chart-title">Weekly Task Completion</h3>
        <div className="chart-container">
          {loading ? (
            <Skeleton style={{ width: "100%", height: "100%" }} />
          ) : (
            <Bar data={barData} options={options} />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

