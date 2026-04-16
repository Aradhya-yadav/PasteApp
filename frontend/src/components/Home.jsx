import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { auth } from "../firebase";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const navigate = useNavigate();

  // 🔁 Fetch paste for edit
  useEffect(() => {
    if (pasteId) {
      axios
        .get(`https://pasteapp-ziza.onrender.com/api/pastes/single/${pasteId}`)
        .then((res) => {
          setTitle(res.data.title);
          setValue(res.data.content);
        })
        .catch(() => toast.error("Failed to load paste ❌"));
    }
  }, [pasteId]);

  // 🚀 Create / Update
  const handleSubmit = async () => {
    const user = auth.currentUser;

    if (!user) {
      toast.error("Login required ❌");
      return;
    }

    if (!title.trim() || !value.trim()) {
      toast.error("Title aur content required hai!");
      return;
    }

    try {
      if (pasteId) {
        // ✏️ UPDATE
        await axios.put(
          `https://pasteapp-ziza.onrender.com/api/pastes/${pasteId}`,
          {
            title,
            content: value,
          }
        );
        toast.success("Updated ✅");
      } else {
        // 🆕 CREATE
        await axios.post("https://pasteapp-ziza.onrender.com/api/pastes", {
          title,
          content: value,
          userId: user.uid,
        });
        toast.success("Created ✅");
      }

      setTitle("");
      setValue("");
      setSearchParams({});
      navigate("/pastes");

    } catch (err) {
      toast.error("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-900 via-black to-gray-900">

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          {pasteId ? "Edit Paste ✏️" : "Create Paste 🚀"}
        </h1>

        {/* Title */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-gray-800 text-white"
          />

          <button
            onClick={handleSubmit}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-3 rounded-xl"
          >
            {pasteId ? "Update" : "Create"}
          </button>
        </div>

        {/* Content */}
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Write your paste..."
          className="w-full h-[40vh] p-4 rounded-xl bg-gray-800 text-white"
        />
      </div>
    </div>
  );
};

export default Home;