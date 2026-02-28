import { Link } from "react-router-dom"

const TeacherList = ({teachers}) => {
    return (
        <>
        <ul>
            {teachers.map((t) => (
                <li key={t._id}>
                    <Link to={`/teacherdetails/${t._id}`}>
                    {t.name}
                    </Link>
                </li>
            ))}
        </ul>
        </>
    )
}

export default TeacherList