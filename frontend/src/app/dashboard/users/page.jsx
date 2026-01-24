"use client";

import { useEffect, useState, useContext } from "react";
import API from "../../../services/api";
import { AuthContext } from "../../../contexts/AuthContext";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";

export default function UsersPage() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  const router = useRouter();

  useEffect(() => {
    if (user) fetchUsers();
  }, [user]);

          useEffect(() => {
      if (!user && typeof window !== "undefined") {
        router.push("/");
      }
    }, [user, router]);
    

  const fetchUsers = async () => {
    try {
      const { data } = await API.get("/auth/users");
      setUsers(data);
    } catch (err) {
      console.error(err);
      // alert("Failed to load users");
    }
  };

  const updateRole = async (id, role) => {
    try {
      await API.put(`/auth/users/${id}/role`, { role });

      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, role } : u
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update role");
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={user?.role} />

      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Users Management</h1>

        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>

                  <td className="p-3">
                    {user?.role === "admin" ? (
                      <select
                        value={u.role}
                        onChange={(e) =>
                          updateRole(u._id, e.target.value)
                        }
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="user">User</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                      </select>
                    ) : (
                      <span className="font-medium">{u.role}</span>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {user?.role !== "admin" && (
          <p className="text-sm text-gray-500 mt-3">
            Only admins can change user roles.
          </p>
        )}
      </div>
    </div>
  );
}
