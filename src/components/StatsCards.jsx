
import { BookOpen, CheckCircle2, Clock3, Target } from "lucide-react";

export default function StatsCards({
  totalTasks,
  completedCount,
  progress,
  totalWeeklyMinutes,
}) {
  const stats = [
    { label: "Total tasks", value: totalTasks, icon: <BookOpen /> },
    { label: "Completed", value: completedCount, icon: <CheckCircle2 /> },
    { label: "Your progress", value: `${progress}%`, icon: <Target /> },
    { label: "Study this week", value: `${totalWeeklyMinutes} min`, icon: <Clock3 /> },
  ];

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div key={item.label} className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <div className="mb-4 flex items-center justify-between text-slate-500">
            <span className="text-sm">{item.label}</span>
            {item.icon}
          </div>
          <p className="text-3xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
