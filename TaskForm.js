import { useState,useEffect } from "react";
import API from "../api";

function TaskForm({selected,loadTasks,clearSelection}){
    const[username,setUsername]=useState("");
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");

    useEffect(()=>{
        if(selected){
            setTitle(selected.title);
            setDescription(selected.description);
            setUsername(selected.username)
        }
    },[selected]);

    const submit=async(e)=>{
        e.preventDefault();
        if(title.trim()===""){
            return alert("Title Required");
        }

        if(description.trim()===""){
            return alert("Description Required");
        }
        if(username.trim()===""){
            return alert("username Required");
        }
        const body={title,description,username};

        try{

        if(selected){
            await API.put("/tasks/"+selected._id,body);
            alert("Task Updated");
            clearSelection();
        }else{
            await API.post("/tasks",body);
            alert("Task Added");
        }
        setTitle("");
        setDescription("");
        setUsername("");
        loadTasks();

    }catch(err){
    alert(err.response?.data?.message);
    }

    }

return(

    <form className="task-form" onSubmit={submit}>
    
    <input type="text"placeholder="Task Title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
    <textarea placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
    <input type="text"placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
    <button>
        {selected?"Update Task":"Add Task"}
    </button>
    </form>
);
}
export default TaskForm;