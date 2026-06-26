import { create } from "zustand";

export const useStore = create((set) => ({
  user: {
    name: "",
    username: "",
    email: "",
    mobile: "",
  },

  categories: [],

  notes: localStorage.getItem("super_notes") || "",

  setUser: (userData) =>
    set({
      user: userData,
    }),

  setCategories: (categoryData) =>
    set({
      categories: categoryData,
    }),

  setNotes: (note) => {
    localStorage.setItem("super_notes", note);

    set({
      notes: note,
    });
  },
}));