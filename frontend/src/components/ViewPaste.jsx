import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { pasteId } = useParams();
  const navigate = useNavigate();

  const [paste, setPaste] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔁 Fetch
  useEffect(() => {
    const fetchPaste = async () => {
      try {
        const res = await axios.get(
          `https://pasteapp-ziza.onrender.com/api/pastes/single/${pasteId}`
        );

        if (!res.data) {
          toast.error("Paste not found ❌");
          navigate("/pastes");
          return;
        }

        setPaste(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to load paste ❌");
        navigate("/pastes");
      } finally {
        setLoading(false);
      }
    };

    fetchPaste();
  }, [pasteId, navigate]);

  // ⏳ Loading
  if (loading) {
    return (
      <p className="text-center text-gray-400 mt-10">
        Loading... ⏳
      </p>
    );
  }

  // 📋 Copy
  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    toast.success("Copied ✅");
  };

  // 🔗 Share
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied 🔗");
  };

  // ✏️ Edit (FIXED)
  const handleEdit = () => {
    navigate(`/?pasteId=${paste._id}`);
  };

  return (
    <div className="flex justify-center px-4">

      <div className="w-full max-w-2xl bg-gray-800 p-6 rounded-2xl shadow-2xl">

        {/* Title */}
        <h1 className="text-3xl font-bold text-yellow-400 text-center mb-4">
          ✏️ {paste.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-gray-400 text-center mb-6">
          📅 {new Date(paste.createdAt).toLocaleString()}
        </p>

        {/* Content */}
        <div className="bg-gray-900 p-4 rounded-lg text-gray-200 whitespace-pre-wrap break-words">
          {paste.content}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">

          <button
            onClick={handleCopy}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition"
          >
            📋 Copy
          </button>

          <button
            onClick={handleEdit}
            className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg transition"
          >
            ✏️ Edit
          </button>

          <button
            onClick={handleShare}
            className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded-lg transition"
          >
            🔗 Share
          </button>

          <button
            onClick={() => navigate("/pastes")}
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
          >
            ⬅ Back
          </button>

        </div>
      </div>
    </div>
  );
};

export default ViewPaste;