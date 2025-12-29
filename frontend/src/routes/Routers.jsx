import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../component/auth/login'
import Signup from '../component/auth/Signup'
import Checklogin from '../component/middleware/checklogin'
import Profile from '../component/auth/profile'
import Fetchusers from '../component/users/Fetchusers'
export default function Routers() {
    
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />  
      <Route 
        path="/profile"
        element={
          <Checklogin>
            <Profile/>
            
          </Checklogin>
        }
      />
      <Route
        path="/allusers"
        element={
          <Checklogin>
            <Fetchusers/>
          </Checklogin>
        }
      />
      
    </Routes>
  )
}
