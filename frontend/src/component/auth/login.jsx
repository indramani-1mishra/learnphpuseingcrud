import React, { useContext, useState } from 'react'
import UserRagister from './UserRagister'
import { userloginInData } from '../helpercode/loginuserdata';
import API from '../api/Api';
import Usercontext from '../../context/userContext/Usercontext';
import { useNavigate } from 'react-router-dom';
//import { userloginInData } from '../helpercode/usersignindata'


export default function Login() {
    const {login}=useContext(Usercontext);
    const navigate = useNavigate();
    const [userinfo, setUserinfo] = useState({
        email:"",
        password:""
    })
    let inputdata = userloginInData(setUserinfo);

    const onsubmithandler = async(e)=>{
        e.preventDefault();
        console.log("login form data", userinfo);
       const res= await  API.post("/auth/login.php", userinfo);
         console.log("response from backend", res.data);
         if(res.data.user){
            login(res?.data?.user);
         }
        self.alert(res.data.message);
        setUserinfo({
            email:"",
            password:""
        });
        navigate("/profile");
    }

  return (
    <>
     <UserRagister
        h1name="User Login"
        submitButton="Login"
        inputdata={inputdata}
        onsubmithandler={(e)=>{(onsubmithandler(e))}}
        userinfo={userinfo}
     /> 
    </>
  )
}
