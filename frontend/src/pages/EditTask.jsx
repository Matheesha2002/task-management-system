import { useEffect, useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import API from "../api/api";


function EditTask(){


    const {id}=useParams();

    const navigate=useNavigate();



    const [title,setTitle]=useState("");

    const [description,setDescription]=useState("");

    const [priority,setPriority]=useState("High");

    const [status,setStatus]=useState("Pending");

    const [dueDate,setDueDate]=useState("");




    useEffect(()=>{

        getTask();

    },[]);




    const getTask=async()=>{


        try{


            const res=await API.get(`/tasks/${id}`);


            setTitle(res.data.title);

            setDescription(res.data.description);

            setPriority(res.data.priority);

            setStatus(res.data.status);


            setDueDate(
                res.data.due_date.split("T")[0]
            );


        }catch(error){

            console.log(error);

        }


    };





    const handleSubmit=async(e)=>{


        e.preventDefault();



        try{


            await API.put(`/tasks/${id}`,{


                title,

                description,

                priority,

                status,

                due_date:dueDate


            });



            alert("Task Updated");


            navigate("/tasks");



        }catch(error){

            console.log(error);

        }


    };






    return(


        <div style={styles.container}>


            <h1>
                Edit Task
            </h1>



            <form

            style={styles.form}

            onSubmit={handleSubmit}

            >



            <input

            style={styles.input}

            value={title}

            onChange={(e)=>setTitle(e.target.value)}

            />



            <textarea

            style={styles.input}

            value={description}

            onChange={(e)=>setDescription(e.target.value)}

            />




            <select

            style={styles.input}

            value={priority}

            onChange={(e)=>setPriority(e.target.value)}

            >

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

            style={styles.input}

            value={status}

            onChange={(e)=>setStatus(e.target.value)}

            >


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





            <input

            style={styles.input}

            type="date"

            value={dueDate}

            onChange={(e)=>setDueDate(e.target.value)}

            />





            <button

            style={styles.button}

            type="submit"

            >

                Update Task

            </button>




            <button

            style={styles.cancel}

            type="button"

            onClick={()=>navigate("/tasks")}

            >

                Cancel

            </button>



            </form>



        </div>


    );


}




const styles={


container:{

    padding:"40px",
    textAlign:"center",
    fontFamily:"Arial"

},


form:{

    width:"350px",
    margin:"auto",
    display:"flex",
    flexDirection:"column",
    gap:"15px"

},


input:{

    padding:"12px",
    border:"1px solid #ccc",
    borderRadius:"8px"

},


button:{

    padding:"12px",
    cursor:"pointer"

},


cancel:{

    padding:"12px",
    cursor:"pointer"

}


};



export default EditTask;