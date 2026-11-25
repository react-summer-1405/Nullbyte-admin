// ** Reducers Imports
import layout from "./layout";
import navbar from "./navbar";
import users from "../views/apps/user/store";
import buildings from "../views/apps/building/store/index.js";

const rootReducer = { navbar, layout, users, buildings };

export default rootReducer;
