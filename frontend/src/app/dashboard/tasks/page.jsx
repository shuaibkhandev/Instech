"use client";

import { useEffect, useState, useContext } from "react";
import API from "../../../services/api";
import { AuthContext } from "../../../contexts/AuthContext";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";

export default function TasksPage() {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [notes, setNotes] = useState({});
  const [project, setProject] = useState("");
  const [description, setDescription] = useState("");
  const [projectsList, setProjectsList] = useState([]);
  const [usersList, setUsersList] = useState([]);

  const router = useRouter();

  useEffect(() => {
    fetchTasks();
    fetchProjectsAndUsers();
  }, []);

          useEffect(() => {
    if (!user && typeof window !== "undefined") {
      router.push("/");
    }
  }, [user, router]);
  

  const fetchProjectsAndUsers = async () => {
    try {
      const [projectsRes, usersRes] = await Promise.all([
        API.get("/projects"),
        API.get("/auth/users"),
      ]);
      setProjectsList(projectsRes.data);
      setUsersList(usersRes.data);
    } catch {
      // alert("Failed to load projects or users");
    }
  };

  const fetchTasks = async () => {
    try {
      const url = user?.role === "user" ? "/tasks/my" : "/tasks";
      const { data } = await API.get(url);
      setTasks(data);
    } catch {
      // alert("Failed to load tasks");
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", { title, description, project, assignedTo });
      setTitle(""); setDescription(""); setAssignedTo(""); setProject("");
      fetchTasks();
    } catch {
      alert("Task creation failed");
    }
  };

  const resolveTask = async (id) => {
    if (!notes[id]) {
      alert("Please enter a resolution note");
      return;
    }
    try {
      await API.put(`/tasks/resolve/${id}`, { resolutionNote: notes[id] });
      setNotes((prev) => ({ ...prev, [id]: "" }));
      fetchTasks();
    } catch {
      alert("Resolve failed");
    }
  };

  const verifyTask = async (id) => {
    try {
      await API.put(`/tasks/verify/${id}`);
      fetchTasks();
    } catch {
      alert("Verification failed");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={user?.role} />
      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Tasks</h1>

        {/* CREATE TASK */}
        {(user?.role === "admin" || user?.role === "moderator") && (
          <form
            onSubmit={createTask}
            className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 rounded"
            />
            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="border p-2 rounded"
              required
            >
              <option value="">Select Project</option>
              {projectsList.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">Assign to user</option>
              {usersList.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
            <button className="bg-blue-600 text-white rounded hover:bg-blue-700">
              Create Task
            </button>
          </form>
        )}

        {/* TASK LIST */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task._id} className="bg-white p-5 rounded shadow">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">{task.title}</h2>

                {/* STATUS DROPDOWN */}
                {task.verifiedByModerator ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">
                    Verified ✔
                  </span>
                ) : user?.role === "admin" || user?.role === "moderator" ? (
                  <select
                    value={task.status}
                    onChange={async (e) => {
                      const newStatus = e.target.value;
                      await API.put(`/tasks/status/${task._id}`, { status: newStatus });
                      setTasks((prev) =>
                        prev.map((t) => (t._id === task._id ? { ...t, status: newStatus } : t))
                      );
                    }}
                    className="border p-1 rounded"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                ) : (
                  <span className="px-3 py-1 bg-gray-200 rounded text-sm">{task.status}</span>
                )}
              </div>

              <p className="text-sm text-gray-500">
                Created by: {task.createdBy?.name || "N/A"}
              </p>
              <p className="text-gray-600 mt-2">
                Project: {task.project?.name || "N/A"}
              </p>
              <p className="text-gray-600">
                Assigned to: {task.assignedTo?.name || "N/A"}
              </p>

              {task.resolutionNote && !task.verifiedByModerator && (
                <p className="mt-2 text-sm bg-gray-100 p-2 rounded">
                  <b>User note:</b> {task.resolutionNote}
                </p>
              )}

              {/* USER RESOLVE INPUT */}
              {user?.role === "user" && task.status !== "resolved" && !task.verifiedByModerator && (
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    placeholder="Resolution note..."
                    value={notes[task._id] || ""}
                    onChange={(e) =>
                      setNotes({ ...notes, [task._id]: e.target.value })
                    }
                    className="border p-2 rounded w-full"
                  />
                  <button
                    onClick={() => resolveTask(task._id)}
                    className="bg-green-600 text-white px-4 rounded hover:bg-green-700"
                  >
                    Resolve
                  </button>
                </div>
              )}

              {/* MODERATOR VERIFY BUTTON */}
              {(user?.role === "moderator" || user?.role === "admin") &&
                task.status === "resolved" &&
                !task.verifiedByModerator && (
                  <button
                    onClick={() => verifyTask(task._id)}
                    className="mt-4 bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
                  >
                    Verify Task
                  </button>
                )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
