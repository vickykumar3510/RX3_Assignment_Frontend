import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchStudents = createAsyncThunk('students/fetchStudents', async() => {
    const response = await fetch('https://reduxtoolkit-student-management-bac-two.vercel.app/students')
    return response.json()
})

export const addStudentAsync = createAsyncThunk('students/addStudent', async(newStudent) => {
    const response = await fetch('https://reduxtoolkit-student-management-bac-two.vercel.app/students', {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json',
        },
        body: JSON.stringify(newStudent)
    })
    return response.json()
})

export const updateStudentAsync = createAsyncThunk('students/updateStudent', async({id, updatedStudent}) => {
    const response = await fetch(`https://reduxtoolkit-student-management-bac-two.vercel.app/students/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(updatedStudent)
    })
    return response.json()
})

export const deleteStudentAsync = createAsyncThunk('students/deleteStudent', async(id) => {
    await fetch(`https://reduxtoolkit-student-management-bac-two.vercel.app/students/${id}`, {
        method: 'DELETE',
    });
    return id;
})

export const studentsSlice = createSlice({
    name: 'students',
    initialState: {
        students: [],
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
        builder.addCase(fetchStudents.pending, (state) => {
            state.status = 'loading'
        })
        
        builder.addCase(fetchStudents.fulfilled, (state, action) => {
            state.status= 'success'
            state.students = action.payload
        })

        builder.addCase(fetchStudents.rejected, (state, action) => {
            state.status = 'error'
            state.error = action.payload.message
        })

        builder.addCase(addStudentAsync.fulfilled, (state, action) => {
            state.students.push(action.payload)
        })
        
        builder.addCase(updateStudentAsync.fulfilled, (state, action) => {
            const index = state.students.findIndex((s) => s._id === action.payload._id)
            if(index !== -1){
                state.students[index] = action.payload
            }
        })

        builder.addCase(deleteStudentAsync.fulfilled, (state, action) => {
            state.students = state.students.filter((s) => s._id !== action.payload)
        })
    }

})

export const { setFilter, setSortBy } = studentsSlice.actions
export default studentsSlice.reducer