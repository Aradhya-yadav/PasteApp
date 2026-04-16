
import { createSlice } from "@reduxjs/toolkit";

// 🔹 Load from localStorage
const loadPastes = () => {
  try {
    const data = localStorage.getItem("pastes");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// 🔹 Save to localStorage
const savePastes = (pastes) => {
  localStorage.setItem("pastes", JSON.stringify(pastes));
};

const initialState = {
  pastes: loadPastes(),
};

const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const updated = [...state.pastes, action.payload];
      state.pastes = updated;
      savePastes(updated);
    },

    updateToPastes: (state, action) => {
      const updated = state.pastes.map((p) =>
        p._id === action.payload._id ? action.payload : p
      );
      state.pastes = updated;
      savePastes(updated);
    },

    removeFromPastes: (state, action) => {
      const updated = state.pastes.filter(
        (p) => p._id !== action.payload
      );
      state.pastes = updated;
      savePastes(updated);
    },
  },
});

export const { addToPastes, updateToPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;

