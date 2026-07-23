import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";


function EditTask() {


    const { id } = useParams();

    const navigate = useNavigate();



    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    const [priority, setPriority] = useState("High");

    const [status, setStatus] = useState("Pending");

    const [dueDate, setDueDate] = useState("");





    // Get Task Details

    useEffect(()=>{

        getTask();

    },[]);





    const getTask = async()=>{


        try{


            const res = await API.get(`/tasks/${id}`);


            setTitle(res.data.title);

            setDescription(res.data.description);

            setPriority(res.data.priority);

            setStatus(res.data.status);



            const date =
            res.data.due_date.split("T")[0];


            setDueDate(date);



        }catch(error){


            console.log(error);


        }


    };







    // Update Task

    const handleSubmit = async(e)=>{


        e.preventDefault();




        // Validation

        if(title.trim()===""){


            alert("Title is required");

            return;


        }





        if(dueDate===""){


            alert("Due date is required");

            return;


        }





        const today =
        new Date()
        .toISOString()
        .split("T")[0];





        if(dueDate < today){


            alert("Due date cannot be earlier than today");

            return;


        }





        if(!priority){


            alert("Priority is required");

            return;


        }





        if(!status){


            alert("Status is required");

            return;


        }





        try{


            await API.put(`/tasks/${id}`,{


                title,

                description,

                priority,

                status,

                due_date: dueDate


            });





            alert("Task Updated Successfully");



            navigate("/tasks");





        }catch(error){


            console.log(error);


        }



    };







    return (

        <div>


            <h1>
                Edit Task
            </h1>





            <form onSubmit={handleSubmit}>



                <input

                type="text"

                placeholder="Task Title"

                value={title}

                onChange={
                    (e)=>setTitle(e.target.value)
                }

                />



                <br/><br/>





                <textarea


                placeholder="Description"


                value={description}


                onChange={
                    (e)=>setDescription(e.target.value)
                }


                />




                <br/><br/>





                <select


                value={priority}


                onChange={
                    (e)=>setPriority(e.target.value)
                }


                >


                    <option value="High">
                        High
                    </option>


                    <option value="Medium">
                        Medium
                    </option>


                    <option value="Low">
                        Low
                    </option>


                </select>





                <br/><br/>






                <select


                value={status}


                onChange={
                    (e)=>setStatus(e.target.value)
                }


                >


                    <option value="Pending">
                        Pending
                    </option>


                    <option value="In Progress">
                        In Progress
                    </option>


                    <option value="Completed">
                        Completed
                    </option>


                </select>





                <br/><br/>






                <input


                type="date"


                value={dueDate}


                onChange={
                    (e)=>setDueDate(e.target.value)
                }


                />






                <br/><br/>





                <button type="submit">

                    Update Task

                </button>





                <button

                type="button"

                onClick={()=>navigate("/tasks")}

                >

                    Cancel

                </button>





            </form>





        </div>

    );


}


export default EditTask;