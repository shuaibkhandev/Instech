"use client";

import { useEffect, useState, useContext } from "react";
import API from "../../../services/api";
import { AuthContext } from "../../../contexts/AuthContext";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";

export default function MyTasksPage() {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState({}); // separate note per task
 const router = useRouter();




  useEffect(() => {
    fetchMyTasks();
  }, []);

        useEffect(() => {
    if (!user && typeof window !== "undefined") {
      router.push("/");
    }
  }, [user, router]);
  

  const fetchMyTasks = async () => {
    try {
      const { data } = await API.get("/tasks/my");
      setTasks(data);
    } catch (err) {
      console.error(err.response?.data || err.message);
      // alert("Failed to load your tasks");
    }
  };

  const resolveTask = async (id) => {
    const note = notes[id];
    if (!note) {
      alert("Please enter a resolution note");
      return;
    }

    try {
      await API.put(`/tasks/resolve/${id}`, { resolutionNote: note });
      // Clear note for this task
      setNotes((prev) => ({ ...prev, [id]: "" }));
      fetchMyTasks(); // refresh tasks
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to resolve task");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={user?.role} />

      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">My Tasks</h1>

        {tasks.length === 0 ? (
          <p>No tasks assigned to you yet.</p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task._id} className="bg-white p-5 rounded shadow">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">{task.title}</h2>
                  <span className="text-sm px-3 py-1 rounded bg-gray-200">
                    {task.status}
                  </span>
                </div>

                <p className="text-gray-600 mt-2">
                  Project: {task.project?.name || "N/A"}
                </p>

                {task.resolutionNote && (
                  <p className="text-sm mt-2 bg-gray-100 p-2 rounded">
                    <b>Your Note:</b> {task.resolutionNote}
                  </p>
                )}

                {/* Only unresolved and unverified tasks can be resolved */}
                {task.status !== "resolved" && !task.verifiedByModerator && (
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      placeholder="Resolution note..."
                      value={notes[task._id] || ""}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          [task._id]: e.target.value,
                        }))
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
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
