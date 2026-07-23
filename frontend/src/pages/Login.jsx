import {useState} from "react";
import API from "../api/axios";
import {useNavigate} from "react-router-dom";


function Login(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate = useNavigate();



    const handleLogin = async()=>{


        try{


            const response = await API.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );


            localStorage.setItem(
                "token",
                response.data.token
            );


            alert("Login Successful");

            navigate("/dashboard");


        }
        catch(error){

            alert(
                error.response.data.message
            );

        }


    };




    return(

        <div>

            <h1>
                Login
            </h1>


            <input
            placeholder="Email"
            onChange={
                e=>setEmail(e.target.value)
            }
            />


            <br/>


            <input
            placeholder="Password"
            type="password"
            onChange={
                e=>setPassword(e.target.value)
            }
            />


            <br/>


            <button onClick={handleLogin}>
                Login
            </button>


        </div>

    );


}


export default Login;