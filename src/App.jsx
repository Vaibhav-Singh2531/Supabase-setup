import React from "react"
import Note from "./pages/Note"
import NotesView from "./pages/NotesView"
import {Routes, Route} from "react-router-dom"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<NotesView/>} />
        <Route path="/:id" element={<NotesView/>} />
      </Routes>
    </>
  )
}

export default App