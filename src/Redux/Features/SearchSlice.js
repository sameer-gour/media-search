import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "Photo",
    results: [],
    loading: true,
    error: null,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },

    setActiveTab(state, action) {
      state.activeTab = action.payload;
    },

    setResults(state, action) {
      state.results = action.payload;
      state.loading = false;
    },

    setLoading(state, action) {
      state.loading = action.payload;
      state.error = null;
    },

    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },

    clearResults(state) {
      state.results = [];
    },
  },
});

export const {
  setQuery,
  setActiveTab,
  setLoading,
  setResults,
  setError,
  clearResults,
} = SearchSlice.actions;

export default SearchSlice.reducer;