import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function CreateTask(){


    const navigate = useNavigate();



    const [title,setTitle]=useState("");

    const [description,setDescription]=useState("");

    const [priority,setPriority]=useState("High");

    const [dueDate,setDueDate]=useState("");



    const handleSubmit = async(e)=>{


        e.preventDefault();



        if(title.trim()===""){

            alert("Title is required");

            return;

        }



        if(dueDate===""){

            alert("Due date is required");

            return;

        }



        const today =
        new Date().toISOString().split("T")[0];



        if(dueDate < today){

            alert("Due date cannot be earlier than today");

            return;

        }




        try{


            await API.post("/tasks",{

                title,

                description,

                priority,

                due_date:dueDate

            });



            alert("Task Created");


            navigate("/tasks");



        }catch(error){

            console.log(error);

        }


    };





    return(

        <div>


            <h1>
                Create Task
            </h1>



            <form onSubmit={handleSubmit}>


                <input

                type="text"

                placeholder="Task Title"

                value={title}

                onChange={(e)=>setTitle(e.target.value)}

                />



                <br/><br/>




                <textarea

                placeholder="Description"

                value={description}

                onChange={(e)=>setDescription(e.target.value)}

                />



                <br/><br/>




                <select

                value={priority}

                onChange={(e)=>setPriority(e.target.value)}

                >

                    <option>High</option>

                    <option>Medium</option>

                    <option>Low</option>


                </select>



                <br/><br/>




                <input

                type="date"

                value={dueDate}

                onChange={(e)=>setDueDate(e.target.value)}

                />



                <br/><br/>




                <button type="submit">

                    Save Task

                </button>



            </form>



        </div>

    );


}


export default CreateTask;