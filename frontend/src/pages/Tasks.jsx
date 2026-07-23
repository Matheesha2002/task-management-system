import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function Tasks() {

    const navigate = useNavigate();


    const [tasks, setTasks] = useState([]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("");

    const [priorityFilter, setPriorityFilter] = useState("");

    const [sort, setSort] = useState("");



    useEffect(() => {

        getTasks();

    }, []);



    const getTasks = async () => {

        try {

            const res = await API.get("/tasks");

            setTasks(res.data);


        } catch(error) {

            console.log(error);

        }

    };




    const deleteTask = async(id)=>{


        const confirmDelete =
        window.confirm("Delete this task?");


        if(!confirmDelete){
            return;
        }


        try{


            await API.delete(`/tasks/${id}`);

            alert("Task Deleted");


            getTasks();


        }catch(error){

            console.log(error);

        }


    };






    // SEARCH + FILTER + SORT

    const filteredTasks = tasks

    .filter((task)=>{


        return task.title
        .toLowerCase()
        .includes(search.toLowerCase());


    })

    .filter((task)=>{


        if(statusFilter===""){
            return true;
        }


        return task.status===statusFilter;


    })


    .filter((task)=>{


        if(priorityFilter===""){
            return true;
        }


        return task.priority===priorityFilter;


    })

    .sort((a,b)=>{


        if(sort==="newest"){

            return new Date(b.created_at)
            -
            new Date(a.created_at);

        }


        if(sort==="oldest"){

            return new Date(a.created_at)
            -
            new Date(b.created_at);

        }


        if(sort==="due"){

            return new Date(a.due_date)
            -
            new Date(b.due_date);

        }


        return 0;


    });







    return (

        <div>


            <h1>Task List</h1>



            <button
            onClick={()=>navigate("/create-task")}
            >
                Add New Task
            </button>



            <br/><br/>



            <input

                type="text"

                placeholder="Search Task"

                value={search}

                onChange={
                    (e)=>setSearch(e.target.value)
                }

            />



            <br/><br/>




            <select

            value={statusFilter}

            onChange={
                (e)=>setStatusFilter(e.target.value)
            }

            >

                <option value="">
                    All Status
                </option>


                <option>
                    Pending
                </option>


                <option>
                    In Progress
                </option>


                <option>
                    Completed
                </option>


            </select>




            <select

            value={priorityFilter}

            onChange={
                (e)=>setPriorityFilter(e.target.value)
            }

            >


                <option value="">
                    All Priority
                </option>


                <option>
                    High
                </option>


                <option>
                    Medium
                </option>


                <option>
                    Low
                </option>


            </select>




            <select

            value={sort}

            onChange={
                (e)=>setSort(e.target.value)
            }

            >

                <option value="">
                    Sort By
                </option>


                <option value="newest">
                    Newest Created
                </option>


                <option value="oldest">
                    Oldest Created
                </option>


                <option value="due">
                    Due Date
                </option>


            </select>




            <hr/>





            {
                filteredTasks.map((task)=>(


                    <div key={task.id}>


                        <h3>
                            {task.title}
                        </h3>



                        <p>
                            {task.description}
                        </p>



                        <p>
                            Priority : {task.priority}
                        </p>



                        <p>
                            Status : {task.status}
                        </p>



                        <p>
                            Due Date : {task.due_date}
                        </p>





                        <button

                        onClick={()=>
                            navigate(`/edit-task/${task.id}`)
                        }

                        >
                            Edit
                        </button>





                        <button

                        onClick={()=>
                            deleteTask(task.id)
                        }

                        >

                            Delete

                        </button>


                        <hr/>


                    </div>



                ))
            }



        </div>

    );


}


export default Tasks;