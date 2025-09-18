import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { dummyBooks } from '../Data';

const API_URL = "https://crudcrud.com/api/fe0c3a7e4e874bdeb2377383f2de957c/books";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("API fetch failed");
      let data = await res.json();

      if (!data || data.length === 0) {
        for (let book of dummyBooks) {
          await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(book),
          });
        }
        const seededRes = await fetch(API_URL);
        data = await seededRes.json();
      }
      return data.map((b, i) => ({ ...b, _id: b._id || `dummy-${i}` }));
    } catch (err) {
      console.warn("API failed, using dummy fallback:", err.message);
      return dummyBooks.map((b, i) => ({ ...b, _id: `dummy-${i}` }));
    }
  }
);

export const addBook = createAsyncThunk(
  "books/addBook",
  async (book) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });
      return await res.json();
    } catch (err) {
      return { ...book, _id: `local-${Date.now()}` };
    }
  }
);

export const deleteBook = createAsyncThunk(
  "books/deleteBook",
  async (_id) => {
    try {
      await fetch(`${API_URL}/${_id}`, { method: "DELETE" });
      return _id;
    } catch (err) {
      return _id;
    }
  }
);

export const updateBook = createAsyncThunk(
  "books/updateBook",
  async (book) => {
    try {
      await fetch(`${API_URL}/${book._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });
      return book;
    } catch (err) {
      return book;
    }
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchBooks.fulfilled, (state, action) => { state.items = action.payload; state.loading = false; })
      .addCase(fetchBooks.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(addBook.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(deleteBook.fulfilled, (state, action) => { state.items = state.items.filter(b => b._id !== action.payload); })
      .addCase(updateBook.fulfilled, (state, action) => { state.items = state.items.map(b => b._id === action.payload._id ? action.payload : b); });
  },
});

export default booksSlice.reducer;
