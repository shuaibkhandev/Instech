"use client";

import { useEffect, useState, useContext } from "react";
import API from "../../../services/api";
import Sidebar from "../../../components/Sidebar";
import { AuthContext } from "../../../contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function AnalyticsPage() {
  const { user } = useContext(AuthContext);
  const router = useRouter();

  const [projectStatus, setProjectStatus] = useState({});
  const [taskDistribution, setTaskDistribution] = useState({});
  const [resolvedPerUser, setResolvedPerUser] = useState([]);
  const [moderatorPerformance, setModeratorPerformance] = useState([]);


    useEffect(() => {
  if (!user && typeof window !== "undefined") {
    router.push("/");
  }
}, [user, router]);


  useEffect(() => {
    if (user) fetchAnalytics();
  }, [user]);




  const fetchAnalytics = async () => {
    try {
      // Fetch admin analytics for both admin & moderator
      if (user.role === "admin" || user.role === "moderator") {
        const [ps, ts, ru] = await Promise.all([
          API.get("/analytics/projects-status"),
          API.get("/analytics/tasks-status"),
          API.get("/analytics/resolved-per-user"),
        ]);

        setProjectStatus(arrayToObj(ps.data));
        setTaskDistribution(arrayToObj(ts.data));
        setResolvedPerUser(ru.data);
      }

      // Fetch moderator-specific performance (optional)
      // if (user.role === "moderator") {
        const mp = await API.get("/analytics/user-verified-tasks");
        setModeratorPerformance(mp.data.taskOverview || []);
      // }
    } catch (err) {
      console.log(err)
      // alert("Failed to load analytics");
    }
  };

  const arrayToObj = (arr) => {
    return arr.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, {});
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar role={user?.role} />

      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>

        {/* Admin / Moderator combined view */}
        {(user?.role === "admin" || user?.role === "moderator") && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard title="Active Projects" value={projectStatus.active || 0} />
              <StatCard title="Completed Projects" value={projectStatus.completed || 0} />
              <StatCard title="Open Tasks" value={taskDistribution.open || 0} />
              <StatCard title="Resolved Tasks" value={taskDistribution.resolved || 0} />
            </div>

            <div className="bg-white p-5 rounded shadow mb-6">
              <h2 className="text-xl font-semibold mb-4">Resolved Tickets Per User</h2>
              <table className="w-full border">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-2 text-left">User</th>
                    <th className="p-2 text-left">Resolved Tickets</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedPerUser.map((u) => (
                    <tr key={u.userId} className="border-t">
                      <td className="p-2">{u.name}</td>
                      <td className="p-2 font-medium">{u.resolvedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Moderator-specific performance below admin stats */}
        {(user?.role === "moderator"  || user?.role === "admin") && moderatorPerformance.length > 0 && (
          <div className="bg-white p-5 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">Your Verified Tasks</h2>
            <table className="w-full border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-2 text-left">Status</th>
                  <th className="p-2 text-left">Count</th>
                </tr>
              </thead>
              <tbody>
                {moderatorPerformance.map((m, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-2">{m._id}</td>
                    <td className="p-2 font-medium">{m.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-5 rounded shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}
