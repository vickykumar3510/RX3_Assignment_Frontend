import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { useDispatch } from "react-redux"
import { useLocation, useNavigate } from "react-router-dom"
import { addTeacherAsync, updateTeacherAsync } from "../features/school/teachersSlice"

const TeacherForm = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const location = useLocation()

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [subject, setSubject] = useState("")
    const [experience, setExperience] = useState("")
    const [gender, setGender] = useState("")
    const [assignedClass, setAssignedClass] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

        const editingTeacher = location.state || null

        useEffect(() => {
        if (editingTeacher) {
            setName(editingTeacher.name || "")
            setAge(editingTeacher.age || "")
            setSubject(editingTeacher.subject || "")
            setExperience(editingTeacher.experience || "")
            setGender(editingTeacher.gender || "")
            setAssignedClass(editingTeacher.assignedClass || "")
        }
    }, [editingTeacher])

    const handleTeacherSubmit = async (e) => {
        e.preventDefault()

        if (!name || !age || !subject || !experience || !gender || !assignedClass) {
            toast.error("Please fill all fields!")
            return
        }

        const teacherData = {
            name,
            age: Number(age),
            subject,
            experience: Number(experience),
            gender,
            assignedClass
        }

        try {
            setIsSubmitting(true)

            if (editingTeacher && editingTeacher._id) {

                await dispatch(
                    updateTeacherAsync({
                        id: editingTeacher._id,
                        updatedTeacher: teacherData
                    })
                ).unwrap()

                toast.success("Teacher updated successfully!")
                navigate(`/teacherdetails/${editingTeacher._id}`)

            } else {
                await dispatch(addTeacherAsync(teacherData)).unwrap()
                toast.success("Teacher added successfully!")

                setName('')
                setAge('')
                setSubject('')
                setExperience('')
                setGender('')
                setAssignedClass('')
            }
        } catch (error) {
            toast.error("Something went wrong!")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="container mt-4">
            <form onSubmit={handleTeacherSubmit}>
                <h1 className="mb-4">
                    {editingTeacher ? "Update Teacher" : "Add Teacher"}
                </h1>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />

                <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Experience (Years)"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                />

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

                <select
                    className="form-control mb-3"
                    value={assignedClass}
                    onChange={(e) => setAssignedClass(e.target.value)}
                >
                    <option value="">Select Class</option>
                    <option value="Ist - Vth">Ist - Vth</option>
                    <option value="VIth - Xth">VIth - Xth</option>
                    <option value="XIth - XIIth">XIth - XIIth</option>
                </select>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Saving..."
                        : editingTeacher
                        ? "Update"
                        : "Add"}
                </button>
            </form>
        </main>
    )
}

export default TeacherForm