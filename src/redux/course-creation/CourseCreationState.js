import { createSlice } from "@reduxjs/toolkit";

const initialParams = {
  Title: null,
  Describe: null,
  MiniDescribe: null,
  Capacity: null,
  CourseTypeId: null,
  SessionNumber: null,
  CurrentCoursePaymentNumber: null,
  TremId: null,
  ClassId: null,
  CourseLvlId: null,
  TeacherId: null,
  Cost: null,
  UniqeUrlString: null,
  Image: null,
  StartTime: null,
  EndTime: null,
  GoogleSchema: null,
  GoogleTitle: null,
  CoursePrerequisiteId: null,
  ShortLink: null,
  TumbImageAddress: null,
  ImageAddress: null,
  CourseStatusId: null,
  Tech: null,
};

const courseCreationSlice = createSlice({
  name: "courseCreation",
  initialState: initialParams,
  reducers: {
    setCourse: (state, action) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { setCourse } = courseCreationSlice.actions;
export default courseCreationSlice.reducer;
