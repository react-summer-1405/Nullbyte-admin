
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../../services/apiClient";

export const getCourseComments = createAsyncThunk(
  "comments/getCourseComments",
  async (params = {}, { rejectWithValue }) => {
    try {
      const page = Number(params.page) || 1;
      const perPage = Number(params.perPage) || 10;

      const response = await apiClient.get("/Course/CommentManagment", {
        params: {
          PageNumber: page,
          RowsOfPage: perPage,
          ...(params.search ? { Query: params.search } : {}),
          ...(params.accept !== undefined && params.accept !== ""
            ? { Accept: params.accept }
            : {}),
          ...(params.teacherId
            ? { TeacherId: params.teacherId }
            : {}),
        },
      });

      if (!Array.isArray(response.data?.comments)) {
        return rejectWithValue("ساختار نظرات دوره‌ها نامعتبر است");
      }

      const startIndex = (page - 1) * perPage;
      const endIndex = page * perPage;

      const pageComments = response.data.comments.slice(
        startIndex,
        endIndex
      );

      return {
        comments: pageComments.map((item) => ({
          ...item,
          type: "course",
          date: item.insertDate,
          authorName:
            item.userFullName ||
            item.author ||
            "نامشخص",
          sourceTitle: item.courseTitle || "نامشخص",
        })),
        totalCount: response.data.totalCount || 0,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "خطا در دریافت نظرات دوره‌ها"
      );
    }
  }
);

export const getNewsComments = createAsyncThunk(
  "comments/getNewsComments",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        "/News/GetAdminNewsComments"
      );

      if (!Array.isArray(response.data)) {
        return rejectWithValue(
          "ساختار نظرات اخبار نامعتبر است"
        );
      }

      const comments = response.data;

      const userIds = [
        ...new Set(
          comments
            .map((item) => Number(item.userId))
            .filter((id) => Number.isInteger(id) && id > 0)
        ),
      ];

      const userResults = await Promise.allSettled(
        userIds.map((id) =>
          apiClient.get(`/User/UserDetails/${id}`)
        )
      );

      const usersMap = {};

      userResults.forEach((result, index) => {
        if (result.status === "fulfilled") {
          usersMap[userIds[index]] = result.value.data;
        }
      });

      return comments.map((item) => {
        const user = usersMap[Number(item.userId)];

        const fullName = user
          ? [user.fName, user.lName]
              .filter(Boolean)
              .join(" ")
              .trim()
          : "";

        return {
          ...item,
          type: "news",
          date: item.inserDate,
          authorName:
            fullName ||
            user?.userName ||
            `کاربر ${item.userId}`,
          pictureAddress:
            user?.currentPictureAddress || null,
          sourceTitle: item.newsId,
          accept: null,
        };
      });
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "خطا در دریافت نظرات اخبار"
      );
    }
  }
);


export const acceptCourseComment = createAsyncThunk(
  "comments/acceptCourseComment",
  async (commentId, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        "/Course/AcceptCourseComment",
        null,
        {
          params: {
            CommentCourseId: commentId,
          },
        }
      );

      if (response.data?.success === false) {
        return rejectWithValue(
          response.data.message || "تأیید دیدگاه ناموفق بود"
        );
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "خطا در تأیید دیدگاه"
      );
    }
  }
);

const commentsSlice = createSlice({
  name: "comments",

  initialState: {
    courseComments: [],
    newsComments: [],
    courseTotalCount: 0,
    courseLoading: false,
    newsLoading: false,
    courseError: null,
    newsError: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getCourseComments.pending, (state) => {
        state.courseLoading = true;
        state.courseError = null;
      })
      .addCase(getCourseComments.fulfilled, (state, action) => {
        state.courseLoading = false;
        state.courseComments = action.payload.comments;
        state.courseTotalCount = action.payload.totalCount;
      })
      .addCase(getCourseComments.rejected, (state, action) => {
        state.courseLoading = false;
        state.courseError =
          action.payload || action.error.message;
      })
      .addCase(getNewsComments.pending, (state) => {
        state.newsLoading = true;
        state.newsError = null;
      })
      .addCase(getNewsComments.fulfilled, (state, action) => {
        state.newsLoading = false;
        state.newsComments = action.payload;
      })
      .addCase(getNewsComments.rejected, (state, action) => {
        state.newsLoading = false;
        state.newsError =
          action.payload || action.error.message;
      });
  },
});

export default commentsSlice.reducer;
