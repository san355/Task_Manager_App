import { useEffect, useState } from "react";
import API from "../api";

function TaskList({search,status,sort,setSelected}){
    const [tasks,setTasks]=useState([]);

    const loadTasks=async()=>{
        try{
            const res=await API.get("/tasks");
            let data=res.data;
            console.log(data);
            if(search){
                const key=search.toLowerCase();
                data=data.filter(task=> task.title.toLowerCase().includes(key) ||task.description.toLowerCase().includes(key) || task.username.toLowerCase().includes(key) ||
                                    new Date(task.createdAt).toLocaleDateString().includes(search)
                );
            }
            if(status){
                data=data.filter(task=>task.status===status);
            }
            if(sort==="old"){
                data.sort((a,b)=>
                new Date(a.createdAt)-new Date(b.createdAt)
            );
            }
            if(sort==="new"){
                data.sort((a,b)=>
                new Date(b.createdAt)-new Date(a.createdAt)
                );
            }
            if(sort==="az"){
                data.sort((a,b)=>
                a.title.localeCompare(b.title)
            );
            }
            if(sort==="za"){
                data.sort((a,b)=>
                b.title.localeCompare(a.title)
            );
            }
            setTasks(data);

        }   
        catch(err){
            console.log(err);
        }

    }

    useEffect(()=>{
        loadTasks();
    },[search,status,sort]);

    const deleteTask=async(id)=>{
        const ok=window.confirm(
        "Are you sure you want to delete this task?"
        );
        if(!ok) return;
        await API.delete("/tasks/"+id);
        alert("Task Deleted");
        loadTasks();
    }

    const changeStatus=async(id,value)=>{

        await API.put("/tasks/"+id,{status:value});
        loadTasks();
    }

return(

<div className="table-container">

    <table>
    <thead>
    <tr>
        <th>Date</th>
        <th>username</th>
        <th>Title</th>
        <th>Description</th>
        <th>Status</th>
        <th>Action</th>
    </tr>
    </thead>

    <tbody>
        {tasks.length===0?
        <tr>
        <td colSpan="5">No Tasks Found</td>
        </tr>
        :
        tasks.map(task=>(
        <tr key={task._id}>
        <td> {new Date(task.createdAt).toLocaleDateString()}</td>
        <td>{task.username}</td>
        <td>{task.title}</td>
        <td>{task.description}</td>
        <td>
            <select value={task.status} onChange={(e)=> changeStatus(task._id,e.target.value)}>
            <option>Pending</option>
            <option>Completed</option>
            </select>
        </td>
        <td>
        <button className="edit-btn" onClick={()=>setSelected(task)}>Edit</button>
        <button className="delete-btn"onClick={()=>deleteTask(task._id)}>Delete </button>
        </td>
        </tr>
    ))

    }

    </tbody>

    </table>

</div>

);

}

export default TaskList;