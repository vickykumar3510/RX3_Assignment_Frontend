import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchStudents } from "../features/students/studentsSlice"
import { updateSchoolStats, setTopStudent } from "../features/school/schoolSlice"
import { fetchTeachers } from "../features/school/teachersSlice"

const SchoolView = () => {
    const dispatch = useDispatch()

    const { students, status, error } = useSelector((state) => state.students)

    const { teachers } = useSelector((state) => state.teachers)

    useEffect(() => {
        dispatch(fetchStudents())
    }, [dispatch])

    useEffect(() => {
        if (students.length > 0) {
            const totalStudents = students.length

            const totalAttendance = students.reduce(
                (sum, student) => sum + (student.attendance),
                0
            )

            const totalMarks = students.reduce(
                (sum, student) => sum + (student.marks),
                0
            )

            const averageAttendance = totalAttendance / totalStudents
            const averageMarks = totalMarks / totalStudents

            const topStudent = students.reduce((top, student) => {
                if (!top || student.marks > top.marks) {
                    return student
                }
                return top
            }, null)

            dispatch(
                updateSchoolStats({
                    totalStudents,
                    averageAttendance,
                    averageMarks,
                    topStudent,
                })
            )

            dispatch(setTopStudent(topStudent))
        }
    }, [students, dispatch])

    useEffect(() => {
        dispatch(fetchTeachers())
    }, [dispatch])

    return (
        <div className="container mt-4">
            {status === "loading" && <p>Loading...</p>}
            {error && <p>{error}</p>}

            <h1>School View</h1>
            <h2 className="display-6">Student Data</h2>

            {students.length > 0 && (
                <div className="mb-4 mt-4">
                    <p><strong>Total Students:</strong> {students.length}</p>

                    <p>
                        <strong>Average Attendance:</strong>{" "}
                        {(
                            students.reduce((sum, s) => sum + (s.attendance || 0), 0) /
                            students.length
                        ).toFixed(2)}
                    </p>

                    <p>
                        <strong>Average Marks:</strong>{" "}
                        {(
                            students.reduce((sum, s) => sum + (s.marks || 0), 0) /
                            students.length
                        ).toFixed(2)}
                    </p>

                    <p>
                        <strong>Top Student:</strong>{" "}
                        {
                            students.reduce((top, s) =>
                                !top || s.marks > top.marks ? s : top,
                                null
                            )?.name || "-"
                        }
                    </p>
                </div>
            )}

            <h2 className="display-6">Teachers Data</h2>
            <p><strong>Total Teachers:</strong> {teachers.length}</p>
        </div>
    )
}

export default SchoolView