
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
    {
      label: "Study this week",
      value: `${totalWeeklyMinutes} min`,
      icon: <Clock3 />,
    },
  ];

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-5 dark:bg-slate-800"
        >
          <div className="mb-3 flex items-center justify-between gap-3 text-slate-500">
            <span className="min-w-0 text-sm font-medium">{item.label}</span>
            <span className="shrink-0 [&>svg]:h-5 [&>svg]:w-5">
              {item.icon}
            </span>
          </div>

          <p className="break-words text-2xl font-bold sm:text-3xl">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
