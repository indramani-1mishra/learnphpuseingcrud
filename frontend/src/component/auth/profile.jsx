import React, { useContext } from 'react'
import Usercontext from '../../context/userContext/Usercontext'
import { useNavigate } from 'react-router-dom';
export default function Profile() {
    const navigate = useNavigate();
    const {user,logout}= useContext(Usercontext);
    if(!user){
        navigate("/login");
        return null;
    }
    
    const onclickhandler = () => {
        logout();
        navigate("/login");
    }
  return (
    <div className='md:w-[30%] m-auto flex flex-col justify-center items-center p-4 shadow-[0px_0px_3px_0px_gray] mt-5' style={{borderRadius:"5px"}}>
        <h1 className='text-3xl font-bold'>User Profile</h1>
        <p className='text-xl mt-5'>Welcome, {user?.name}!</p>
        <p className='text-xl mt-2'>Email: {user?.email}</p>
        <button className='bg-red-600 text-white px-5 py-2 rounded-lg cursor-pointer
                     hover:bg-red-700 focus:outline-none 
                     focus:ring-2 focus:ring-red-400 transition mt-5' onClick={() => onclickhandler()}>
            Logout
        </button>
         
    </div>
  )
}
