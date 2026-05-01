import * as React from "react";

import { Card, CardContent } from "../ui/Card";

function clamp01(n) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function Percent({ value }) {
  const pct = Math.round(clamp01(value) * 100);
  return <span>{pct}%</span>;
}

export default function ProductivityStats({
  total = 0,
  completed = 0,
  open = 0,
  overdue = 0,
  onTimeCompletionRate = 0
}) {
  const completionRate = total ? completed / total : 0;
  const overdueRate = open ? overdue / open : 0;

  return (
    <Card className="productivity-card">
      <CardContent>
        <div className="productivity-head">
          <div>
            <div className="productivity-title">Productivity</div>
            <div className="helper">Completion, on-time delivery, and risk</div>
          </div>
          <div className="productivity-score">
            <Percent value={completionRate} />
          </div>
        </div>

        <div className="productivity-bars">
          <div className="productivity-row">
            <div className="productivity-label">Completion rate</div>
            <div className="productivity-bar">
              <div className="productivity-fill productivity-fill--primary" style={{ width: `${clamp01(completionRate) * 100}%` }} />
            </div>
            <div className="productivity-value">
              <Percent value={completionRate} />
            </div>
          </div>

          <div className="productivity-row">
            <div className="productivity-label">On-time completion</div>
            <div className="productivity-bar">
              <div className="productivity-fill productivity-fill--success" style={{ width: `${clamp01(onTimeCompletionRate) * 100}%` }} />
            </div>
            <div className="productivity-value">
              <Percent value={onTimeCompletionRate} />
            </div>
          </div>

          <div className="productivity-row">
            <div className="productivity-label">Overdue risk</div>
            <div className="productivity-bar">
              <div className="productivity-fill productivity-fill--danger" style={{ width: `${clamp01(overdueRate) * 100}%` }} />
            </div>
            <div className="productivity-value">
              <Percent value={overdueRate} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

