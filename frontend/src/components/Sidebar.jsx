"use client";

import Link from "next/link";

export default function Sidebar({ role }) {
  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col p-6">
      <h2 className="text-2xl font-bold mb-8">Instech</h2>

      <nav className="flex flex-col space-y-4">
        <Link href="/dashboard" className="hover:bg-gray-700 p-2 rounded">
          Dashboard
        </Link>

        {(role === "admin" || role === "moderator") && (
          <Link href="/dashboard/projects" className="hover:bg-gray-700 p-2 rounded">
            Projects
          </Link>
        )}

        {(role === "moderator" || role === "admin") && (
          <Link href="/dashboard/tasks" className="hover:bg-gray-700 p-2 rounded">
            Tasks
          </Link>
        )}

          <Link href="/dashboard/my-tasks" className="hover:bg-gray-700 p-2 rounded">
            My Tasks
          </Link>

        {(role === "moderator" || role === "admin") && (
          <Link href="/dashboard/analytics" className="hover:bg-gray-700 p-2 rounded">
            Analytics
          </Link>
        )}

            {role === "admin" && (
          <Link href="/dashboard/users" className="hover:bg-gray-700 p-2 rounded">
            Users
          </Link>
        )}
      </nav>
    </aside>
  );
}
