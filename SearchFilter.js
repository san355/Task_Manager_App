import { useState } from "react";

function SearchFilter({setSearch,setStatus,setSort}){

    const [value,setValue]=useState("");

return(

    <div className="filter-container">
    <input type="text" placeholder="Search Title / Description / Date" value={value}
        onChange={(e)=>{ setValue(e.target.value); setSearch(e.target.value)}}
    />
    <select onChange={(e)=>setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
    </select>

    <select onChange={(e)=>setSort(e.target.value)}>
        <option value="new">Newest First</option>
        <option value="old">Oldest First</option>
        <option value="az">Title A-Z</option><option value="za">Title Z-A</option>
    </select>
    </div>

);

}

export default SearchFilter;