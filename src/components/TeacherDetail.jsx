import { useParams, Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useEffect } from "react"
import { deleteTeacherAsync, fetchTeachers } from "../features/school/teachersSlice"
import { toast } from "react-toastify"

const TeacherDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { teachers, status } = useSelector((state) => state.teachers)

    const teacher = teachers.find((t) => t._id === id)

    useEffect(() => {
        dispatch(fetchTeachers())
    }, [dispatch])

    const handleDelete = async () => {
        try {
            await dispatch(deleteTeacherAsync(teacher._id)).unwrap()
            toast.success("Teacher deleted successfully!")
            navigate('/teacherview')
        } catch (error) {
            toast.error("Failed to delete teacher")
            console.error(error)
        }
    }

    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (!teacher) {
        return <p>Teacher not found</p>
    }

    return (
        <div>
            <h1 className="mb-4">Teacher Detail</h1>
            <p><strong>Name:</strong> {teacher.name}</p>
            <p><strong>Age:</strong> {teacher.age}</p>
            <p><strong>Subject:</strong> {teacher.subject}</p>
            <p><strong>Experience:</strong> {teacher.experience}</p>
            <p><strong>Gender:</strong> {teacher.gender}</p>
            <p><strong>Class:</strong> {teacher.assignedClass}</p>

            <button className="btn btn-info text-white">
                <Link className="text-decoration-none" to="/teacherform" state={teacher}>
                    Edit Details
                </Link>
            </button>{" "}

            <button className="btn btn-danger" onClick={handleDelete}>
                Delete
            </button>
        </div>
    )
}

export default TeacherDetail