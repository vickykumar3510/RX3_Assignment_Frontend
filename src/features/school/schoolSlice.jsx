import { createSlice } from "@reduxjs/toolkit";

const schoolSlice = createSlice({
    name: "school",
    initialState: {
        name: "My School",
        address: "123 Street",
        totalStudents: 0,
        averageAttendance: 0,
        averageMarks: 0,
        topStudent: null,
    },
    reducers: {
        
        updateSchool: (state, action) => {
            return { ...state, ...action.payload };
        },


        updateSchoolStats: (state, action) => {
            const { totalStudents, averageAttendance, averageMarks, topStudent } = action.payload;
            state.totalStudents = totalStudents;
            state.averageAttendance = averageAttendance;
            state.averageMarks = averageMarks;
            state.topStudent = topStudent;
        },

        setTopStudent: (state, action) => {
            state.topStudent = action.payload;
        },
    },
});

export const { updateSchool, updateSchoolStats, setTopStudent } = schoolSlice.actions;
export default schoolSlice.reducer;