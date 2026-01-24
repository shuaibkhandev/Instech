"use client";

import { useEffect, useState, useContext } from "react";
import API from "../../../services/api";
import { AuthContext } from "../../../contexts/AuthContext";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";

export default function ProjectsPage() {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, []);

          useEffect(() => {
      if (!user && typeof window !== "undefined") {
        router.push("/");
      }
    }, [user, router]);
    


  const fetchProjects = async () => {
    try {
      const { data } = await API.get("/projects");
      setProjects(data);
    } catch (err) {
      console.log(err)
      // alert("Failed to load projects");
    }
  };

  const createProject = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/projects", { name, description });
      
      setName("");
      setDescription("");
      fetchProjects();
    } catch (err) {
      console.log(err);
      
      alert("Project creation failed", err);
    }
  };

  const updateStatus = async (id, status) => {
  try {
    await API.put(`/projects/${id}/status`, { status });

    setProjects((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, status } : p
      )
    );
  } catch (err) {
    console.error(err);
    alert("Failed to update status");
  }
};


const deleteProject = async (id) => {
  try {
    await API.delete(`/projects/${id}`);
    alert("Project deleted successfully");
    fetchProjects();
  } catch (err) {
    console.error(err);
    alert("Failed to delete project");
  }
};


  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={user?.role} />

      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Projects</h1>

        {/* Create Project */}
        {(user?.role === "admin" || user?.role === "moderator") && (
          <form
            onSubmit={createProject}
            className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <input
              type="text"
              placeholder="Project name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 rounded"
              required
            />
            <button className="bg-blue-600 text-white rounded hover:bg-blue-700">
              Create Project
            </button>
          </form>
        )}

        {/* Projects List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              className="bg-white p-5 rounded shadow"
            >
              <h2 className="text-xl font-semibold">{project.name}</h2>
              <p className="text-gray-600 mt-2">{project.description}</p>
            <p className="text-sm mt-2 flex items-center gap-2">
  <span>Status:</span>

  {(user?.role === "admin" || user?.role === "moderator") ? (
    <select
      value={project.status || "active"}
      onChange={(e) =>
        updateStatus(project._id, e.target.value)
      }
      className="border rounded px-2 py-1 text-sm"
    >
      <option value="active">Active</option>
      <option value="pending">Pending</option>
      <option value="completed">Completed</option>
    </select>
  ) : (
    <span className="font-medium">{project.status}</span>
  )}
</p>

<p className="text-sm text-gray-500 mt-2">
  Created by:{" "}
  <span className="font-medium text-gray-700">
    {project.createdBy?.name || "Unknown"}
  </span>
</p>

              {(user?.role === "admin" || user?.role === "moderator") && (
                <button
                  onClick={() => deleteProject(project._id)}
                  className="mt-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
