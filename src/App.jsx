import Navbar from "./components/Navbar"
import { Routes, Route } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import StudentView from "./components/StudentView"
import StudentForm from "./components/StudentForm"
import ClassView from "./components/ClassView"
import StudentDetail from "./components/StudentDetail"
import SchoolView from "./components/SchoolView"

import TeacherForm from "./components/TeacherForm"
import TeacherView from "./components/TeacherView"
import TeacherDetail from "./components/TeacherDetail"

export default function App () {
  return (
    <>
    <Navbar />
    <main className="container mt-4"> 
        <ToastContainer autoClose={3000}/>
        <Routes>
          <Route path ='/' element={<StudentView />}></Route>
          <Route path ='/studentView' element={<StudentView />}></Route>
          <Route path ='/studentform' element={<StudentForm />}></Route>
          <Route path ='/studentdetails/:id' element={<StudentDetail />}></Route>
          <Route path ='/classview' element={<ClassView />}></Route>
          <Route path ='/schoolview' element={<SchoolView />}></Route>
          <Route path ='/teacherform' element={<TeacherForm />}></Route>
          <Route path ='/teacherview' element={<TeacherView />}></Route>
          <Route path ='/teacherdetails/:id' element={<TeacherDetail />}></Route>
        </Routes>
    </main>
    </>
  )
}