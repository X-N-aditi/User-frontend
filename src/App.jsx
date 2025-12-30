import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList />}/>
        <Route path="/add" element={<UserForm />}/>
        <Route path="/edit/:id" element={<UserForm />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App
