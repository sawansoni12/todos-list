import logo from './logo.svg';
import './App.css';
import Header from './MyComponent/Header';
import Todos from './MyComponent/Todos';
import Footer from './MyComponent/Footer';
import PropsTypes from "prop-types";
import React, {useState} from 'react';
import { Routes, Route } from 'react-router-dom';
import About from './MyComponent/About';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const onDelete=(todo)=>{
    console.log("I am ondelete of todo", todo);
    // let index =todos.indexOf(todo);
    // todos.splice(index,1);
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }))

  }
  const editTodo = (todo) => {
  let newTitle = prompt("Edit title", todo.title);
  let newDesc = prompt("Edit description", todo.desc);

  if (newTitle && newDesc) {
    setTodos(
      todos.map((t) =>
        t.sNo === todo.sNo
          ? { ...t, title: newTitle, desc: newDesc }
          : t
      )
    );
  }
};
const toggleDarkMode=()=>{
  setDarkMode(!darkMode);
};
  const [todos,setTodos]=useState([
    {
      sNo:1,
      title:"Morning Yoga & Stretching",
      desc:"20 minutes yoga and breathing exercise",
      tag:"Health"
    },
       {
      sNo:2,
      title:"Self Study Time",
      desc:"Revise subjects and practice coding problems",
      tag:"Study"
      
    },
       {
      sNo:3,
      title:"Gym Workout Session",
      desc:"Strength training and cardio for one hour",
      tag:"Fitness"

    },
       {
      sNo:4,
      title:"Healthy meals and hydration check",
      desc:"Eat balanced meals and drink at least 2L water",
      tag:"Health"

    },
     {
      sNo:5,
      title:"Sleep & Daily Reflection",
      desc:"Sleep 7-8 hours and review daily progress",
      tag:"Personal"
    }

  ])
return (
  <div className={darkMode ? "dark-mode" : "light-mode"}>
    
    <Header toggleDarkMode={toggleDarkMode} />

    <Routes>
      <Route 
        path="/" 
        element={
          <Todos
            todos={todos}
            onDelete={onDelete}
            onEdit={editTodo}
          />
        } 
      />

      <Route path="/about" element={<About />} />
    </Routes>

    <Footer />
    
  </div>
);
}

export default App;
// Header.defaultProps={
//   title:"Your Title",
//   SearchBar:true
// }

// Header.PropsTypes={
//   title:PropsTypes.string,
//   SearchBar:PropsTypes.bool.isRequired
// }
