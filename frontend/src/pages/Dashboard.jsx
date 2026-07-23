import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function Dashboard() {

    const navigate = useNavigate();


    const [data, setData] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
    });



    useEffect(() => {

        getDashboard();

    }, []);



    const getDashboard = async () => {

        try {

            const res = await API.get("/tasks/dashboard");

            setData(res.data);

        } catch (error) {

            console.log(error);

        }

    };



    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };



    return (

        <div style={styles.container}>


            <h1>
                Task Dashboard
            </h1>


            <button 
                style={styles.logout}
                onClick={logout}
            >
                Logout
            </button>



            <div style={styles.cardContainer}>


                <div style={styles.card}>
                    <h3>Total Tasks</h3>
                    <h2>{data.total}</h2>
                </div>



                <div style={styles.card}>
                    <h3>Pending</h3>
                    <h2>{data.pending}</h2>
                </div>



                <div style={styles.card}>
                    <h3>In Progress</h3>
                    <h2>{data.inProgress}</h2>
                </div>



                <div style={styles.card}>
                    <h3>Completed</h3>
                    <h2>{data.completed}</h2>
                </div>


            </div>



            <button
                style={styles.button}
                onClick={() => navigate("/tasks")}
            >
                View Tasks
            </button>


        </div>

    );

}



const styles = {


    container: {

        textAlign:"center",
        padding:"40px",
        fontFamily:"Arial"

    },


    cardContainer: {

        display:"flex",
        justifyContent:"center",
        gap:"20px",
        marginTop:"30px",
        flexWrap:"wrap"

    },


    card: {

        width:"180px",
        padding:"20px",
        border:"1px solid #ddd",
        borderRadius:"10px",
        boxShadow:"0 2px 8px rgba(0,0,0,0.1)"

    },


    button: {

        marginTop:"30px",
        padding:"12px 25px",
        cursor:"pointer"

    },


    logout: {

        padding:"10px 20px",
        cursor:"pointer"

    }


};


export default Dashboard;