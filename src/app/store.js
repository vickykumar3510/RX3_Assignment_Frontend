import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "../features/students/studentsSlice";
import schoolReducer from "../features/school/schoolSlice";
import teacherReducer from '../features/school/teachersSlice'

export default configureStore({
  reducer: {
    students: studentsReducer,
    school: schoolReducer,
    teachers: teacherReducer
  }
});