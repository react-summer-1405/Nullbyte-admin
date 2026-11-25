
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../../services/apiClient";

export const getBuildings = createAsyncThunk(
  "buildings/getBuildings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/Building");

      if (!Array.isArray(response.data)) {
        return rejectWithValue(
          "ساختار اطلاعات ساختمان‌ها نامعتبر است"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "خطا در دریافت ساختمان‌ها"
      );
    }
  }
);
export const getBuildingDetails = createAsyncThunk(
  "buildings/getBuildingDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        `/Building/${encodeURIComponent(id)}`
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "دریافت جزئیات ناموفق بود"
        );
      }

      return response.data?.data ?? response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "خطا در دریافت جزئیات ساختمان"
      );
    }
  }
);

export const addBuilding = createAsyncThunk(
  "buildings/addBuilding",
  async (buildingData, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        "/Building",
        buildingData
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "ثبت ساختمان ناموفق بود"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.title ||
          error.message ||
          "خطا در افزودن ساختمان"
      );
    }
  }
);


export const updateBuilding = createAsyncThunk(
  "buildings/updateBuilding",
  async (buildingData, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(
        "/Building",
        buildingData
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "ویرایش ساختمان ناموفق بود"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.title ||
          error.message ||
          "خطا در ویرایش ساختمان"
      );
    }
  }
);



export const updateBuildingStatus = createAsyncThunk(
  "buildings/updateBuildingStatus",
  async ({ id, active }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(
        "/Building/Active",
        {
          id,
          active,
        }
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "تغییر وضعیت ساختمان ناموفق بود"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data?.meta?.cause ||
          error.message ||
          "خطا در تغییر وضعیت ساختمان"
      );
    }
  }
);


const buildingsSlice = createSlice({
  name: "buildings",

  initialState: {
    data: [],
    selectedBuilding: null,
    loading: false,
    error: null,
  },

  reducers: {
    clearSelectedBuilding: (state) => {
      state.selectedBuilding = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBuildings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBuildings.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getBuildings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(getBuildingDetails.fulfilled, (state, action) => {
        state.selectedBuilding = action.payload;
      });
  },
});

export const { clearSelectedBuilding } = buildingsSlice.actions;

export default buildingsSlice.reducer;
