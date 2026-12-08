// ** Redux Imports
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { useQuery } from "@tanstack/react-query";
// ** Axios Imports
import axios from "axios";
import { getCourseComment } from "../../../core/Get";
import { title } from "process";

export const getData = createAsyncThunk(async (params) => {
  const response = await getCourseComment;
  return {
    params,
    data: response,
    allData: response,
    totalPages: response.length,
  };
});

export const deleteInvoice = createAsyncThunk(
  "appInvoice/deleteInvoice",
  async (id, { dispatch, getState }) => {
    await axios.delete("/apps/invoice/delete", { id });
    await dispatch(getData(getState().invoice.params));
    return id;
  },
);

export const commentSlice = createSlice({
  name: "comments",
  initialState: {
    data: [],
    allData: [],
    total: 1,
    params: {},
    status: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getInfo.fulfilled, (state, action) => {
      state.data = action.payload.data;
      state.allData = action.payload.allData;
      state.total = action.payload.totalPages;
      state.params = action.payload.params;
    });
  },
});

export default commentSlice.reducer;
