import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { useLocation } from "react-router-dom"
import { addStudentAsync, updateStudentAsync } from "../features/students/studentsSlice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

const StudentForm = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const location = useLocation()
    const editingStudent = location?.state ?? null

    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [grade, setGrade] = useState('')
    const [gender, setGender] = useState('')
    const [attendance, setAttendance] = useState('')
    const [marks, setMarks] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (editingStudent) {
            setName(editingStudent.name || '')
            setAge(editingStudent.age || '')
            setGrade(editingStudent.grade || '')
            setGender(editingStudent.gender || '')
            setAttendance(editingStudent.attendance || '')
            setMarks(editingStudent.marks || '')
        }
    }, [editingStudent])

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!name || !age || !grade || !gender) {
            toast.error("Please fill all fields!")
            return
        }

        const newStudent = {
            name,
            age: Number(age),
            grade,
            gender,
            ...(editingStudent && {
                attendance: Number(attendance),
                marks: Number(marks)
            })
        }

        try {
            setIsSubmitting(true)

            if (editingStudent) {
                await dispatch(updateStudentAsync({
                    id: editingStudent._id,
                    updatedStudent: newStudent
                })).unwrap()

                toast.success("Student updated successfully!")
                navigate(`/studentdetails/${editingStudent._id}`)
            } else {
                await dispatch(addStudentAsync(newStudent)).unwrap()

                toast.success("Student added successfully!")

        
                setName('')
                setAge('')
                setGrade('')
                setGender('')
                setAttendance('')
                setMarks('')
            }

        } catch (error) {
            toast.error("Something went wrong!")
            console.error(error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h1>{editingStudent ? 'Edit Student' : 'Add Student'}</h1>

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            /><br /><br />

            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            /><br /><br />

            <input
                type="text"
                placeholder="Grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
            /><br /><br />

            <label>Gender: </label>{" "}
            <input
                type="radio"
                name="gender"
                value="Male"
                checked={gender === 'Male'}
                onChange={(e) => setGender(e.target.value)}
            /> Male{" "}

            <input
                type="radio"
                name="gender"
                value="Female"
                checked={gender === 'Female'}
                onChange={(e) => setGender(e.target.value)}
            /> Female
            <br /><br />

            {editingStudent && (
                <>
                    <input
                        type="number"
                        placeholder="Attendance"
                        value={attendance}
                        onChange={(e) => setAttendance(e.target.value)}
                    /><br /><br />

                    <input
                        type="number"
                        placeholder="Marks"
                        value={marks}
                        onChange={(e) => setMarks(e.target.value)}
                    /><br /><br />
                </>
            )}

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting
                    ? "Saving..."
                    : editingStudent ? "Update" : "Add"}
            </button>
        </form>
    )
}

export default StudentForm