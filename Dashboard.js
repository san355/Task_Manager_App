import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchFilter from "../components/SearchFilter";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard(){
    const [search,setSearch]=useState("");
    const [status,setStatus]=useState("");
    const [sort,setSort]=useState("new");
    const [selected,setSelected]=useState(null);

return(

    <div>
    <Navbar/>
    <div className="container">
    <h2>Task Manager Dashboard</h2>
    <SearchFilter setSearch={setSearch} setStatus={setStatus} setSort={setSort}/>
    <TaskForm selected={selected} clearSelection={()=>setSelected(null)}loadTasks={()=>window.location.reload()}/>
    <TaskList search={search}status={status}sort={sort}setSelected={setSelected}/>
    </div>

</div>

);

}

export default Dashboard;