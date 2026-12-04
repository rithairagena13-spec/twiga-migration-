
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
  const [taskSubject, setTaskSubject] = useState(
    subjects[0]?.id ?? ""
  );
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

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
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
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#263238]">
            My Tasks
          </h2>
          <p className="mt-1 text-sm text-[#84908B]">
            Organize your learning and keep track of your progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSubjectForm(!showSubjectForm)}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#E8E9E3] bg-white px-4 py-3 text-sm font-semibold text-[#173F35] transition hover:bg-[#F7F6F1]"
        >
          {showSubjectForm ? <X size={17} /> : <BookOpen size={17} />}
          {showSubjectForm ? "Close" : "Add Subject"}
        </button>
      </div>

      {showSubjectForm && (
        <form
          onSubmit={handleAddSubject}
          className="flex flex-col gap-3 rounded-2xl border border-[#E8E9E3] bg-white p-5 sm:flex-row"
        >
          <input
            type="text"
            value={subjectName}
            onChange={(event) => setSubjectName(event.target.value)}
            placeholder="Enter subject name"
            className="min-w-0 flex-1 rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35]"
          />

          <button
            type="submit"
            className="rounded-xl bg-[#173F35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245747]"
          >
            Save Subject
          </button>
        </form>
      )}

      <form
        onSubmit={handleAddTask}
        className="rounded-2xl border border-[#E8E9E3] bg-white p-5 shadow-sm"
      >
        <h3 className="mb-4 font-bold text-[#263238]">
          Add a New Task
        </h3>

        <div className="grid gap-3 md:grid-cols-2">
          <input
            type="text"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            placeholder="What do you need to study?"
            className="rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35] md:col-span-2"
          />

          <select
            value={activeTaskSubject}
            onChange={(event) => setTaskSubject(event.target.value)}
            disabled={subjects.length === 0}
            className="rounded-xl border border-[#E8E9E3] bg-white px-4 py-3 text-sm outline-none focus:border-[#173F35]"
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
            className="rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none focus:border-[#173F35]"
          />
        </div>

        <button
          type="submit"
          disabled={!taskTitle.trim() || !activeTaskSubject}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#173F35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245747] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={17} />
          Add Task
        </button>
      </form>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#84908B]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your tasks..."
            className="w-full rounded-xl border border-[#E8E9E3] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[#173F35]"
          />
        </div>

        <div className="flex gap-2">
          {["all", "pending", "done"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-xl px-4 py-3 text-sm font-semibold capitalize transition ${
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

      <div className="space-y-3">
        {visibleTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DADDD5] bg-white px-5 py-12 text-center">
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
                className="flex items-center gap-4 rounded-2xl border border-[#E8E9E3] bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => dispatch(taskToggled(task.id))}
                  aria-label={
                    task.completed ? "Mark task as pending" : "Complete task"
                  }
                  className="shrink-0 text-[#173F35]"
                >
                  {task.completed ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <Circle size={23} />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`truncate font-semibold ${
                      task.completed
                        ? "text-[#84908B] line-through"
                        : "text-[#263238]"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#84908B]">
                    <span className="rounded-full bg-[#F7F6F1] px-3 py-1">
                      {subject?.name ?? "No subject"}
                    </span>

                    {task.dueDate && (
                      <span className="flex items-center gap-1">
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
