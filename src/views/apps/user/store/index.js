
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../../services/apiClient";

export const getAllData = createAsyncThunk("appUsers/getAllData", async () => {
  const response = await axios.get("/api/users/list/all-data");
  return response.data;
});export const getData = createAsyncThunk("appUsers/getData", async (params) => {
  const response = await apiClient.get("/User/UserMannage", {
    params: {
      PageNumber: params.page,
      RowsOfPage: params.perPage,
      SortingCol: params.sortColumn || undefined,
      SortType: params.sort || undefined,
      Query: params.q || undefined,

      IsActiveUser:
        params.status === "" || params.status == null
          ? undefined
          : params.status === "active",

      IsDeletedUser:
  params.isDelete === "" || params.isDelete == null
    ? undefined
    : params.isDelete === "true",

      roleId: params.role || undefined,
    },
  });

  return {
    params,
    data: (response.data.listUser || []).map((user) => ({
      id: user.id,
      fullName:
        [user.fName, user.lName].filter(Boolean).join(" ") ||
        user.userName ||
        "Unknown",
      username: user.userName,
      email: user.gmail,
      avatar: user.currentPictureAddress,
     role: user.roles?.join(", ") || "unknown",
      registrationDate: user.insertDate
        ? new Date(user.insertDate).toLocaleDateString("en-US")
        : "-",
      status: user.active ? "active" : "inactive",
      isDelete: user.isDelete,
      insertDate: user.insertDate,
    })),
    totalPages: response.data.totalCount || 0,
  };
});
export const getUser = createAsyncThunk(
  'appUsers/getUser',
  async id => {
    const response = await apiClient.get(`/User/UserDetails/${id}`)
    return response.data
  }
)

export const updateUser = createAsyncThunk(
  'appUsers/updateUser',
  async (userData, { dispatch, rejectWithValue }) => {
    try {
      const response = await apiClient.put(
        '/User/UpdateUser',
        userData
      )

      if (response.data?.success === false) {
        return rejectWithValue(response.data.message)
      }

      await dispatch(getUser(userData.id)).unwrap()

      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'خطا در ویرایش کاربر'
      )
    }
  }
)

export const addUser = createAsyncThunk(
  'appUsers/addUser',
  async (user, { dispatch, getState, rejectWithValue }) => {
    try {
      const response = await apiClient.post('/User/CreateUser', user)

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || 'Failed to create user'
        )
      }

      await dispatch(getData(getState().users.params))

      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      )
    }
  }
)


export const updateUserAccess = createAsyncThunk(
  'appUsers/updateUserAccess',
  async ({ userId, roleId, enable }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        '/User/AddUserAccess',
        {
          userId: Number(userId),
          roleId: Number(roleId)
        },
        {
          params: {
            Enable: String(enable)
          }
        }
      )

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || 'تغییر نقش انجام نشد'
        )
      }

      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'خطا در تغییر نقش کاربر'
      )
    }
  }
)

export const deleteUser = createAsyncThunk(
  "appUsers/deleteUser",
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete(
        "/User/DeleteUser",
        {
          data: {
            userId: Number(id),
          },
        }
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "حذف کاربر انجام نشد"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "خطا در حذف کاربر"
      );
    }
  }
);


export const appUsersSlice = createSlice({
  name: "appUsers",
  initialState: {
    data: [],
    total: 1,
    params: {},
    selectedUser: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getData.fulfilled, (state, action) => {
        state.data = action.payload.data;
        state.params = action.payload.params;
        state.total = action.payload.totalPages;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.selectedUser = action.payload;
      });
  },
});

export default appUsersSlice.reducer;
