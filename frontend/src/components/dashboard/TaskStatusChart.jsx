import { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";

import "./chartjs";
import { Card, CardContent } from "../ui/Card";
import Skeleton from "../ui/Skeleton";
import { getTaskCounts } from "./taskAnalytics";

export default function TaskStatusChart({ tasks = [], loading = false }) {
  const doughnutData = useMemo(() => {
    const counts = getTaskCounts(tasks);
    const open = Math.max(0, (counts?.pending || 0) + (counts?.inProgress || 0));
    const completed = counts?.completed || 0;

    return {
      labels: ["Pending", "Completed"],
      datasets: [
        {
          data: [open, completed],
          backgroundColor: ["rgba(217, 119, 6, 0.6)", "rgba(16, 185, 129, 0.6)"],
          borderColor: ["rgba(217, 119, 6, 1)", "rgba(16, 185, 129, 1)"],
          borderWidth: 1,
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
        <h3 className="chart-title">Completed vs Pending</h3>
        <div className="chart-container">
          {loading ? (
            <Skeleton style={{ width: "100%", height: "100%", borderRadius: "50%" }} />
          ) : (
            <Doughnut data={doughnutData} options={options} />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

