import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function Dashboard() {

    const navigate = useNavigate();


    const [data,setData] = useState({

        total:0,
        pending:0,
        inProgress:0,
        completed:0

    });



    useEffect(()=>{

        getDashboard();

    },[]);



    const getDashboard = async()=>{

        try{

            const res = await API.get("/tasks/dashboard");

            setData(res.data);


        }catch(error){

            console.log(error);

        }

    };




    const logout = ()=>{

        localStorage.removeItem("token");

        navigate("/");

    };




    return (

        <div>


            <h1>
                Task Dashboard
            </h1>



            <button onClick={logout}>
                Logout
            </button>



            <hr />



            <h3>
                Total Tasks : {data.total}
            </h3>



            <h3>
                Pending : {data.pending}
            </h3>



            <h3>
                In Progress : {data.inProgress}
            </h3>



            <h3>
                Completed : {data.completed}
            </h3>




            <br/>


            <button
            onClick={()=>navigate("/tasks")}
            >
                View Tasks
            </button>



        </div>

    );

}


export default Dashboard;