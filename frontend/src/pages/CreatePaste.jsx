import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { auth } from "../firebase";

const CreatePaste = () => {
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const editId = searchParams.get("edit");

  /* =========================
     🔁 LOAD (EDIT)
  ========================= */
  useEffect(() => {
    const fetchPaste = async () => {
      if (editId) {
        try {
          const res = await axios.get(
            `https://pasteapp-ziza.onrender.com/api/pastes/${editId}`
          );
          setContent(res.data.content);
        } catch (err) {
          console.log(err);
          toast.error("Failed to load paste ❌");
        }
      }
    };

    fetchPaste();
  }, [editId]);

  /* =========================
     💾 SAVE / UPDATE
  ========================= */
  const handleSave = async () => {
    if (!content.trim()) {
      toast.error("Write something ❌");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      toast.error("Login required ❌");
      return;
    }

    try {
      if (editId) {
        // ✏️ UPDATE
        await axios.put(
          `https://pasteapp-ziza.onrender.com//api/pastes/${editId}`,
          { content }
        );
        toast.success("Paste updated ✏️");
      } else {
        // ➕ CREATE
        await axios.post("https://pasteapp-ziza.onrender.com//api/pastes", {
          content,
          userId: user.uid,
        });
        toast.success("Paste created 🚀");
      }

      navigate("/pastes");
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong ❌");
    }
  };

  return (
    <div className="bg-gray-800 p-8 min-h-[600px] rounded-2xl shadow-xl">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
        {editId ? "✏️ Edit Paste" : "✨ Create Paste"}
      </h1>

      {/* Content */}
      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-2">Content</p>

        <textarea
          placeholder="Write your paste..."
          className="w-full h-[420px] px-4 py-3 rounded-xl bg-gray-900 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* Button */}
      <button
        onClick={handleSave}
        className="w-full py-3 rounded-xl font-semibold text-black bg-gradient-to-r from-yellow-400 to-pink-500 hover:scale-[1.02] transition"
      >
        {editId ? "Update Paste ✏️" : "Save Paste 🚀"}
      </button>

    </div>
  );
};

export default CreatePaste;
