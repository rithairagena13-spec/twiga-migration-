
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Plus,
  Search,
  Trash2,
  CheckCircle2,
  Circle,
  CalendarDays,
  BookOpen,
  X,
} from "lucide-react";
import {
  taskAdded,
  taskToggled,
  taskDeleted,
} from "../context/tasksSlice";
import { subjectAdded } from "../context/subjectsSlice";

export default function TasksSection({ tasks, subjects }) {
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const savedFilter = params.get("filter");

    return ["all", "pending", "done"].includes(savedFilter)
      ? savedFilter
      : "all";
  });

  const [taskTitle, setTaskTitle] = useState("");
  const [taskSubject, setTaskSubject] = useState(subjects[0]?.id ?? "");
  const [taskDate, setTaskDate] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [showSubjectForm, setShowSubjectForm] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const savedFilter = params.get("filter");

      setFilter(
        ["all", "pending", "done"].includes(savedFilter)
          ? savedFilter
          : "all"
      );
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);

    if (filter === "all") {
      url.searchParams.delete("filter");
    } else {
      url.searchParams.set("filter", filter);
    }

    window.history.replaceState({}, "", url);
  }, [filter]);

  const activeTaskSubject = subjects.some(
    (subject) => String(subject.id) === String(taskSubject)
  )
    ? taskSubject
    : subjects[0]?.id ?? "";

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "done" && task.completed) ||
        (filter === "pending" && !task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const handleAddTask = (event) => {
    event.preventDefault();

    if (!taskTitle.trim() || !activeTaskSubject) return;

    dispatch(
      taskAdded({
        title: taskTitle.trim(),
        subjectId: activeTaskSubject,
        dueDate: taskDate,
      })
    );

    setTaskTitle("");
    setTaskDate("");
  };

  const handleAddSubject = (event) => {
    event.preventDefault();

    if (!subjectName.trim()) return;

    dispatch(
      subjectAdded({
        id: crypto.randomUUID(),
        name: subjectName.trim(),
        color: "#D6A756",
      })
    );

    setSubjectName("");
    setShowSubjectForm(false);
  };

  return (
    <section className="w-full min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold text-[#263238] dark:text-white">
            My Tasks
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#84908B]">
            Organize your learning and keep track of your progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSubjectForm(!showSubjectForm)}
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#E8E9E3] bg-white px-4 py-3 text-sm font-semibold text-[#173F35] transition hover:bg-[#F7F6F1] sm:w-auto"
        >
          {showSubjectForm ? <X size={17} /> : <BookOpen size={17} />}
          {showSubjectForm ? "Close" : "Add Subject"}
        </button>
      </div>

      {showSubjectForm && (
        <form
          onSubmit={handleAddSubject}
          className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[#E8E9E3] bg-white p-4 sm:flex-row sm:p-5"
        >
          <input
            type="text"
            value={subjectName}
            onChange={(event) => setSubjectName(event.target.value)}
            placeholder="Enter subject name"
            className="w-full min-w-0 flex-1 rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35]"
          />

          <button
            type="submit"
            disabled={!subjectName.trim()}
            className="w-full shrink-0 rounded-xl bg-[#173F35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245747] disabled:opacity-50 sm:w-auto"
          >
            Save Subject
          </button>
        </form>
      )}

      <form
        onSubmit={handleAddTask}
        className="min-w-0 rounded-2xl border border-[#E8E9E3] bg-white p-4 shadow-sm sm:p-5"
      >
        <h3 className="mb-4 font-bold text-[#263238]">
          Add a New Task
        </h3>

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            placeholder="What do you need to study?"
            className="w-full min-w-0 rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35] sm:col-span-2"
          />

          <select
            value={activeTaskSubject}
            onChange={(event) => setTaskSubject(event.target.value)}
            disabled={subjects.length === 0}
            className="w-full min-w-0 rounded-xl border border-[#E8E9E3] bg-white px-4 py-3 text-sm outline-none focus:border-[#173F35]"
          >
            {subjects.length === 0 && (
              <option value="">Add a subject first</option>
            )}

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={taskDate}
            onChange={(event) => setTaskDate(event.target.value)}
            className="w-full min-w-0 rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35]"
          />
        </div>

        <button
          type="submit"
          disabled={!taskTitle.trim() || !activeTaskSubject}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245747] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <Plus size={17} />
          Add Task
        </button>
      </form>

      <div className="flex min-w-0 flex-col gap-3">
        <div className="relative min-w-0">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#84908B]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your tasks..."
            className="w-full min-w-0 rounded-xl border border-[#E8E9E3] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#173F35]"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["all", "pending", "done"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-xl px-2 py-3 text-sm font-semibold capitalize transition ${
                filter === option
                  ? "bg-[#173F35] text-white"
                  : "border border-[#E8E9E3] bg-white text-[#84908B] hover:bg-[#F7F6F1]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 space-y-3">
        {visibleTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DADDD5] bg-white px-4 py-12 text-center sm:px-5">
            <BookOpen
              size={32}
              className="mx-auto mb-3 text-[#84908B]"
            />
            <h3 className="font-semibold text-[#263238]">
              No tasks found
            </h3>
            <p className="mt-1 text-sm text-[#84908B]">
              Add a task or change your search and filter.
            </p>
          </div>
        ) : (
          visibleTasks.map((task) => {
            const subject = subjects.find(
              (item) => String(item.id) === String(task.subjectId)
            );

            return (
              <article
                key={task.id}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#E8E9E3] bg-white p-3 shadow-sm transition hover:shadow-md sm:items-center sm:gap-4 sm:p-4"
              >
                <button
                  type="button"
                  onClick={() => dispatch(taskToggled(task.id))}
                  aria-label={
                    task.completed ? "Mark task as pending" : "Complete task"
                  }
                  className="mt-1 shrink-0 text-[#173F35] sm:mt-0"
                >
                  {task.completed ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <Circle size={23} />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`break-words font-semibold ${
                      task.completed
                        ? "text-[#84908B] line-through"
                        : "text-[#263238]"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#84908B]">
                    <span className="max-w-full truncate rounded-full bg-[#F7F6F1] px-3 py-1">
                      {subject?.name ?? "No subject"}
                    </span>

                    {task.dueDate && (
                      <span className="flex shrink-0 items-center gap-1">
                        <CalendarDays size={13} />
                        {task.dueDate}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => dispatch(taskDeleted(task.id))}
                  aria-label="Delete task"
                  className="shrink-0 rounded-lg p-2 text-[#84908B] transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
