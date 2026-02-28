import { Link } from "react-router-dom"

const StudentList = ({students}) => {
    return (
        <>
        <ul>
            {students.map((s) => (
                <li key={s._id}>
                    <Link to={`/studentdetails/${s._id}`}>
                    {s.name} (Age: {s.age})
                    </Link>
                </li>
            ))}
        </ul>
        </>
    )
}

export default StudentList