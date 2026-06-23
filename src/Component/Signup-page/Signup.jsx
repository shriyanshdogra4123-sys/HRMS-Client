import { Link } from "react-router-dom";
import { useState } from "react";

function Signup(){

    let [ signupData, setSignupData] =useState({});  //logindata- hold data, setlogindata- update data
    
    let [error, setError] = useState({}) 

    let handleChange = (e) => {

        let { name, value } = e.target;   //destructuring the name and value
        setSignupData({ ...signupData, [name]: value});

    };

    let formError = {};

    let handleValidate = (signupData) => {

        if (!signupData.username){
            formError.username = "Username is required!";
        }
        else if (!signupData.email){
            formError.email = "Email is required!";
        }
        else if (!signupData.password){
            formError.password = "Password is required!";
        }
        else if (!signupData.conpassword){
            formError.conpassword = "Confirm Password is required!";

        }else (
            console.log("Api data", signupData)
        )
        setError(formError);
     };

    let handleClick = () => {
        
        handleValidate(signupData);

    };

     console.log(error.username)
     console.log(error.email)
     console.log(error.password)
     console.log(error.conpassword)

    return(
    <>
    <div className="grid grid-cols-3 gap-4">
      <div className="..."></div>
      <div className="m-auto">
        <div className="card w-100 h-150 border-3 border-pink-400 m-auto rounded-md shadow-xl/20">
          <h1 className="card-header text-center font-bold text-2xl">Create an account🚀</h1>
          <div className="card-body w-80 h-100 m-auto mt-10">
            <div className="mb-4">
              <div>
                <label className="font-bold text-sm">Username</label>
              </div>
              <input className="w-full border border-black-500 h-8 rounded-md" type="text" placeholder="Your full name" onChange={handleChange} name="username"/>
              <p className="text-red-600">{error.username}</p>
            </div>
            <div className="mb-4">
              <div>
                <label className="font-bold text-sm">Email</label>
              </div>
              <input className="w-full border border-black-500 h-8 rounded-md" type="email" placeholder="you@example.com" onChange={handleChange} name="email"/>
              <p className="text-red-600">{error.email}</p>
            </div>
            <div className="mb-4">
              <div>
                <label className="font-bold text-sm">Password</label>
              </div>
              <input className="w-full border border-black-500 h-8 rounded-md" type="password" placeholder="Enter a password" onChange={handleChange} name="password" />
              <p className="text-red-600">{error.password}</p>
            </div>
            <div className="mb-8">
              <div>
                <label className="font-bold text-sm">Confirm Password</label>
              </div>
              <input className="w-full border border-black-500 h-8 rounded-md" type="password" placeholder="Confirm your password" onChange={handleChange} name="conpassword" />
              <p className="text-red-600">{error.conpassword}</p>
            </div>
            <div className="btn w-full text-center mb-2">
              <button className="btn border-2 border-pink-500 bg-pink-300 p-1 rounded-xl w-80" onClick={handleClick}>Create Account✅</button>
            </div>
            <Link to="/login">Already have an account❓ Login</Link>
          </div>
        </div>
      </div>
      <div className="..."></div>
    </div>
    </>
    )
};

export default Signup;
