"use client";

import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import Sidebar from "../../components/Sidebar";
import API from "../../services/api";

export default function DashboardPage() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();


  // Redirect if not logged in
  useEffect(() => {
    if (!user && typeof window !== "undefined") {
      router.push("/");
    }
  }, [user, router]);

  
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar role={user?.role} />

      {/* Main content */}
      <div className="flex-1 p-6 overflow-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div>
            <span className="mr-4 font-medium">Hi, {user?.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </header>

      </div>
    </div>
  );
}
