// ** Reducers Imports
import layout from "./layout";
import navbar from "./navbar";
import CourseCreation from "./course-creation/CourseCreationState";

import users from "../views/apps/user/store";
import buildings from "../views/apps/building/store/index.js";
import comments from "../views/apps/comments/store/index.js";

const rootReducer = {
  navbar,
  layout,
  users,
  buildings,
  comments,
  CourseCreation,
};

export default rootReducer;
