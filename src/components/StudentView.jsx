import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { fetchStudents } from "../features/students/studentsSlice"
import StudentList from "./StudentList"
import { Link } from "react-router-dom"

const StudentView = () => {
    const dispatch = useDispatch()

    const { students, status, error } = useSelector(
        (state) => state.students
    )

    useEffect(() => {
        dispatch(fetchStudents())
    }, [])

    return (
        <div>
            {status === 'loading' && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <h1 className="mb-4">Student View</h1>
            <Link to="/studentform" className="btn btn-success text-white text-decoration-none">Add Student</Link><br/><br/>
            <h1 className="mb-4">Student List</h1>
            <StudentList students={students} />
        </div>
    )
}

export default StudentView