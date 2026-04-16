import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [pastes, setPastes] = useState([]);

  /* =========================
     FETCH DATA
  ========================= */
  useEffect(() => {
    axios
      .get("https://pasteapp-ziza.onrender.com//api/pastes")
      .then((res) => setPastes(res.data))
      .catch((err) => console.log(err));
  }, []);

  /* =========================
     STATS
  ========================= */
  const totalPastes = pastes.length;

  const totalLikes = pastes.reduce(
    (sum, p) => sum + (p.likes || 0),
    0
  );

  const avgLikes =
    pastes.length > 0
      ? Math.round(totalLikes / pastes.length)
      : 0;

  const latestPaste =
    pastes[pastes.length - 1]?.content || "None";

  /* =========================
     DATE-WISE STATS
  ========================= */
  const getDateStats = () => {
    const map = {};

    pastes.forEach((p) => {
      const date = new Date(p.id).toLocaleDateString();
      map[date] = (map[date] || 0) + 1;
    });

    return Object.entries(map);
  };

  const dateStats = getDateStats();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">

        {/* HEADING */}
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 to-pink-500 text-transparent bg-clip-text">
          📊 Dashboard
        </h1>

        {/* ================= STATS CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg">
            <h2 className="text-3xl text-yellow-400">{totalPastes}</h2>
            <p className="text-gray-400">Total Pastes</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg">
            <h2 className="text-3xl text-pink-400">{totalLikes}</h2>
            <p className="text-gray-400">Total Likes</p>
          </div>

          <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg">
            <h2 className="text-sm text-green-400 truncate">
              {latestPaste}
            </h2>
            <p className="text-gray-400">Latest Paste</p>
          </div>

        </div>

        {/* ================= USER ANALYTICS ================= */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">
            👤 User Analytics
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-gray-700 p-4 rounded-xl text-center">
              <h2 className="text-lg text-green-400">{avgLikes}</h2>
              <p className="text-gray-400 text-sm">Avg Likes</p>
            </div>

            <div className="bg-gray-700 p-4 rounded-xl text-center">
              <h2 className="text-lg text-yellow-400">
                {pastes.length > 0 ? "Active" : "Inactive"}
              </h2>
              <p className="text-gray-400 text-sm">User Status</p>
            </div>

          </div>
        </div>

        {/* ================= DATE CHART ================= */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">
            📅 Daily Activity
          </h2>

          <div className="flex items-end gap-4 h-40">

            {dateStats.map(([date, count], i) => (
              <div key={i} className="flex flex-col items-center">

                <div
                  className="w-8 bg-blue-500 rounded"
                  style={{ height: `${count * 30}px` }}
                ></div>

                <p className="text-xs mt-2 text-gray-400">
                  {date.slice(0, 5)}
                </p>

              </div>
            ))}

          </div>
        </div>

        {/* ================= LIKE ACTIVITY ================= */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">
            📈 Likes Activity
          </h2>

          <div className="flex items-end gap-3 h-40">

            {pastes.slice(-7).map((p, i) => (
              <div
                key={i}
                className="w-8 bg-yellow-400 rounded"
                style={{
                  height: `${20 + (p.likes || 0) * 20}px`,
                }}
              ></div>
            ))}

          </div>
        </div>

        {/* ================= RECENT ================= */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">
            📝 Recent Pastes
          </h2>

          {pastes.length === 0 ? (
            <p className="text-gray-400">No pastes yet ❌</p>
          ) : (
            pastes.slice(-5).reverse().map((p) => (
              <div
                key={p.id}
                className="border-b border-gray-700 py-3 flex justify-between"
              >
                <span className="text-gray-300 truncate w-[70%]">
                  {p.content}
                </span>

                <span className="text-pink-400">
                  ❤️ {p.likes}
                </span>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
};

export default Dashboard;