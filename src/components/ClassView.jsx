import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { 
    setFilter, 
    setSortBy, 
    fetchStudents 
} from "../features/students/studentsSlice"

const ClassView = () => {
    const dispatch = useDispatch()

    const { students, filter, sortBy, status } = useSelector(
        (state) => state.students
    )

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchStudents())
        }
    }, [dispatch, status])

    const filteredStudents = students.filter((s) => {
        if (filter === "Boys") return s.gender === "Male"
        if (filter === "Girls") return s.gender === "Female"
        return true
    })

    const sortedStudents = [...filteredStudents].sort((a, b) => {
        if (sortBy === "Name") return a.name.localeCompare(b.name)
        if (sortBy === "Marks") return (a.marks || 0) - (b.marks || 0)
        if (sortBy === "Attendance") return (a.attendance || 0) - (b.attendance || 0)
        return 0
    })

    const handleFilterChange = (e) => {
        dispatch(setFilter(e.target.value))
    }

    const handleSortChange = (e) => {
        dispatch(setSortBy(e.target.value))
    }


    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (status === "error") {
        return <p>Error loading students</p>
    }

    return (
        <div>
            <h1 className="mb-4">Class View</h1>

            <label htmlFor="byGender">Filter By Gender:</label>{" "}
            <select
                id="byGender"
                value={filter}
                onChange={handleFilterChange}
            >
                <option value="All">All</option>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
            </select>

            <br /><br />

            <label htmlFor="sortBy">Sort by:</label>{" "}
            <select
                id="sortBy"
                value={sortBy}
                onChange={handleSortChange}
            >
                <option value="Name">Name</option>
                <option value="Marks">Marks</option>
                <option value="Attendance">Attendance</option>
            </select>

            <br /><br />

            {sortedStudents.length === 0 ? (
                <p>No students found</p>
            ) : (
                <ul>
                    {sortedStudents.map((student) => (
                        <li key={student._id}>
                            <strong>{student.name}</strong>  
                            {" - Gender: "}
                            {student.gender || "Not Provided"}  
                            {" - Marks: "}
                            {student.marks ?? "N/A"}  
                            {" - Attendance: "}
                            {student.attendance ?? "N/A"}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default ClassView