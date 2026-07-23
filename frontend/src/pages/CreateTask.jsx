import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function CreateTask(){


    const navigate = useNavigate();


    const [title,setTitle] = useState("");

    const [description,setDescription] = useState("");

    const [priority,setPriority] = useState("High");

    const [dueDate,setDueDate] = useState("");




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


        <div style={styles.container}>


            <h1>
                Create Task
            </h1>



            <form 
            style={styles.form}
            onSubmit={handleSubmit}
            >



                <input

                style={styles.input}

                type="text"

                placeholder="Task Title"

                value={title}

                onChange={(e)=>setTitle(e.target.value)}

                />



                <textarea

                style={styles.input}

                placeholder="Description"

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

                    Save Task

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
    borderRadius:"8px",
    border:"1px solid #ccc"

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



export default CreateTask;