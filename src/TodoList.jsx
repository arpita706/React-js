import { useState } from "react";
import {v4 as uuidv4} from 'uuid';

export default function TodoList(){
    let [todos , setTodos] = useState([{task : "Sample Task" , id: uuidv4() , isDone: false}]);
    let[newTodo , setNewTodo] = useState([""]);

    let addNewTodo = () =>{
    setTodos((prevTodos) => {
        return [...todos , {task : newTodo , id : uuidv4(), isDone : false }];
    });
    setNewTodo([""]);
    }

    let updateTodoVal = (event) => {
        setNewTodo(event.target.value);   
    }

    let deleteTodo = (id) =>{
        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id))
    }

    let markAllDone = () => {
        setTodos((prevTodos) => (
            prevTodos.map((todo)=> {
                return {
                    ...todo,
                    isDone : true
                };
            })
        ));
    };

    let markAsDone = (id)=>{
        setTodos((prevTodos) => (
            prevTodos.map((todo)=> {
                if(todo.id == id){
                    return {
                    ...todo,
                    isDone : true
                    };
                }else{
                    return todo;
                }
                
            })
        ));
    }

    
    return(
        <div>
           
            <input placeholder="Add a task.." value={newTodo} onChange={updateTodoVal}></input>
            <br></br> <br></br>
            <button onClick = {addNewTodo}>Add Task</button>
            <br></br>
            <br></br>
            <br></br>
            <hr></hr>

            <h3>TODO LIST</h3>
            <ul>
                {
                    todos.map((todo) => (
                        <li key={todo.id}>
                            <span style={todo.isDone ? {textDecorationLine : "line-through"}:{} } >{todo.task}</span>
                             &nbsp; &nbsp; 
                            <button onClick={ () => deleteTodo(todo.id)} >Delete</button>
                            <button onClick={ () => markAsDone(todo.id)} >Mark As Done</button>
                           
                        </li>
                    ))
                }
            </ul>
            <button onClick={markAllDone}>Mark All As Done</button>
            <br></br>
            
        </div>
    )
}