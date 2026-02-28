import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchTeachers = createAsyncThunk('teachers/fetchTeachers', async() => {
    const response = await fetch('https://reduxtoolkit-student-management-bac-two.vercel.app/teachers')
    return response.json()
})

export const addTeacherAsync = createAsyncThunk('teachers/addTeacher', async(newTeacher) => {
    const response = await fetch('https://reduxtoolkit-student-management-bac-two.vercel.app/teachers', {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json',
        },
        body: JSON.stringify(newTeacher)
    })
    return response.json()
})

export const updateTeacherAsync = createAsyncThunk('teachers/updateTeacher', async({id, updatedTeacher}) => {
    const response = await fetch(`https://reduxtoolkit-student-management-bac-two.vercel.app/teachers/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(updatedTeacher)
    })
    return response.json()
})

export const deleteTeacherAsync = createAsyncThunk('teachers/deleteTeacher', async(id) => {
    await fetch(`https://reduxtoolkit-student-management-bac-two.vercel.app/teachers/${id}`, {
        method: 'DELETE',
    });
    return id;
})

export const teachersSlice = createSlice({
    name: 'teachers',
    initialState: {
        teachers: [],
        status: 'idle',
        error: null,
        filter: 'All',
        sortBy: 'name',
    },
    reducers: {
        setFilter: (state, action) => {
            state.filter = action.payload
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchTeachers.pending, (state) => {
            state.status = 'loading'
        })
        
        builder.addCase(fetchTeachers.fulfilled, (state, action) => {
            state.status= 'success'
            state.teachers = action.payload
        })

        builder.addCase(fetchTeachers.rejected, (state, action) => {
            state.status = 'error'
            state.error = action.payload.message
        })

        builder.addCase(addTeacherAsync.fulfilled, (state, action) => {
            state.teachers.push(action.payload)
        })
        
        builder.addCase(updateTeacherAsync.fulfilled, (state, action) => {
            const index = state.teachers.findIndex((s) => s._id === action.payload._id)
            if(index !== -1){
                state.teachers[index] = action.payload
            }
        })

        builder.addCase(deleteTeacherAsync.fulfilled, (state, action) => {
            state.teachers = state.teachers.filter((s) => s._id !== action.payload)
        })
    }

})

export const { setFilter, setSortBy } = teachersSlice.actions
export default teachersSlice.reducer