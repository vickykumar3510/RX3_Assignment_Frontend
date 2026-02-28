import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { fetchTeachers } from "../features/school/teachersSlice"
import TeacherList from "./TeacherList"

import { Link } from "react-router-dom"

const TeacherView = () => {
    const dispatch = useDispatch()

    const { teachers, status, error } = useSelector(
        (state) => state.teachers
    )

    useEffect(() => {
        dispatch(fetchTeachers())
    }, [])

    return (
        <div>
            {status === 'loading' && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <h1 className="mb-4">Teacher View</h1>
            <Link to="/teacherform" className="btn btn-success text-white text-decoration-none">Add Teacher</Link><br/><br/>
            <h1 className="mb-4">Teacher List</h1>
            <TeacherList teachers={teachers} />
        </div>
    )
}

export default TeacherView