import React, { useEffect, useState } from "react";
import axios from "axios";

const Pastes = () => {
  const [pastes, setPastes] = useState([]);

  useEffect(() => {
    axios
      .get("https://pasteapp-ziza.onrender.com//api/pastes")
      .then((res) => setPastes(res.data));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`https://pasteapp-ziza.onrender.com//api/pastes/${id}`);
    setPastes((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLike = async (id) => {
    const res = await axios.post(
      `https://pasteapp-ziza.onrender.com//api/pastes/like/${id}`
    );

    setPastes((prev) =>
      prev.map((p) => (p.id === id ? res.data : p))
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-yellow-400 to-pink-500 text-transparent bg-clip-text">
          📋 My Pastes
        </h1>

        {pastes.length === 0 ? (
          <p className="text-center text-gray-400">
            No pastes found ❌
          </p>
        ) : (

          <div className="space-y-5">

            {pastes.map((p) => (
              <div
                key={p.id}
                className="bg-gray-800 p-5 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition duration-200"
              >
                {/* Content */}
                <p className="text-gray-200 text-lg whitespace-pre-wrap">
                  {p.content}
                </p>

                {/* Date */}
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(p.id).toLocaleString()}
                </p>

                {/* Buttons */}
                <div className="mt-4 flex gap-3">

                  {/* Like */}
                  <button
                    onClick={() => handleLike(p.id)}
                    className="px-4 py-1 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-400 transition"
                  >
                    ❤️ {p.likes}
                  </button>

                  {/* Copy */}
                  <button
                    onClick={() => navigator.clipboard.writeText(p.content)}
                    className="px-4 py-1 rounded-lg bg-yellow-500 text-black font-medium hover:bg-yellow-400 transition"
                  >
                    📋 Copy
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-4 py-1 rounded-lg bg-red-500 text-white font-medium hover:bg-red-400 transition"
                  >
                    🗑 Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Pastes;