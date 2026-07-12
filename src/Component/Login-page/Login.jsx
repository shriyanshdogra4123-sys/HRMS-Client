import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

let baseUrl = import.meta.env.VITE_BASE_URL;


function login(){

    let navigate= useNavigate();

    let [loginData, setLoginData] =useState({}); //logindata- hold data, setlogindata- update data

    let [error, setError] = useState({}) 
    let handleChange = (event) => {

        let { name, value } = event.target;   //destructuring the name and value
        setLoginData({ ...loginData, [name]: value});

    };

    let formError = {};

    let handleValidate = (loginData) => {

        if (!loginData.email){
            formError.email = "Email is required!";
        }
        else if (!loginData.password){
            formError.password = "Password is required!";
        }else {

        axios.post(`${baseUrl}/login`, loginData).then((res)=>{
            let {success, message, token, email, role} = res.data;

            
            if(role == "employee"){
                alert(message);
                localStorage.setItem("auth_token", token);
                navigate("/employee/panel", {state: email});
            }else{
             alert(message);
                localStorage.setItem("auth_token", token);
                navigate("/admin")
            }

        
        }).catch((err)=>{
             let {success, message} = err.response.data;
            if(success === false){
              alert(message);
            }
            console.log(err.response.data);
        })
        console.log("Api data", loginData)
            
}
        setError(formError);
     };

    let handleClick = () => {
        
        handleValidate(loginData);


    };
    
    console.log(error.email)
    console.log(error.password)


    return(
    <>
    <div className="grid grid-cols-3 gap-4">
  <div className="..."></div>
  <div className="m-auto">
  <div className="card w-100 h-150 border-3 border-pink-400 m-auto rounded-md shadow-xl/20">
  <h1 className="card-header text-center font-bold text-2xl">Login</h1>
  <div className="card-body w-80 h-100 m-auto mt-10">
  <div className="mb-4">
    <div>
        <label className="font-bold text-sm">Email</label>
    </div>
    <input className="w-full border border-black-500 h-8 rounded-md" type="email" onChange={handleChange} name="email"/>
    <p className="text-red-600">{error.email}</p>
  </div>
  <div className="mb-8">
    <div>
        <label className="font-bold text-sm">Password</label>
    </div>
    <input className="w-full border border-black-500 h-8 rounded-md" type="password" onChange={handleChange} name="password"/>
    <p className="text-red-600">{error.password}</p>
  </div>

  <div className="btn w-full text-center mb-2">
    <button className="btn border-2 border-pink-500 bg-pink-300 p-1 rounded-xl w-80" onClick={handleClick}>Login✅</button>
  </div>
  <Link to="/signup">Don't have an account☹️❓</Link>
  </div>
  </div>
  </div>
  <div className="..."></div>
</div>
    </>
    )
};

export default login;