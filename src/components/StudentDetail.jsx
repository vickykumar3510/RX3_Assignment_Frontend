import { useParams, Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useEffect } from "react"
import { deleteStudentAsync, fetchStudents } from "../features/students/studentsSlice"
import { toast } from "react-toastify"

const StudentDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { students, status } = useSelector((state) => state.students)

    const student = students.find((s) => s._id === id)

    useEffect(() => {
        dispatch(fetchStudents())
    }, [dispatch])

    const handleDelete = async () => {
        try {
            await dispatch(deleteStudentAsync(student._id)).unwrap()
            toast.success("Student deleted successfully!")
            navigate('/studentview')
        } catch (error) {
            toast.error("Failed to delete student")
            console.error(error)
        }
    }

    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (!student) {
        return <p>Student not found</p>
    }

    return (
        <div>
            <h1 className="mb-4">Student Detail</h1>
            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Age:</strong> {student.age}</p>
            <p><strong>Grade:</strong> {student.grade}</p>
            <p><strong>Attendance:</strong> {student.attendance?? 'N/A'}</p>
            <p><strong>Marks:</strong> {student.marks?? 'N/A'}</p>

            <button className="btn btn-info text-white">
                <Link className="text-decoration-none" to="/studentform" state={student}>
                    Edit Details
                </Link>
            </button>{" "}

            <button className="btn btn-danger" onClick={handleDelete}>
                Delete
            </button>
        </div>
    )
}

export default StudentDetail