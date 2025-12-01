import React from 'react'
import {Navigate} from 'react-router-dom'

const ProtectedRoute = ({children}) => {
    const token = localStorage.getItem("jwttoken")
  return  token?children:<Navigate to= "/login"/> 
}

export default ProtectedRoute






//? children is a default key no need to keep it (jwt token)
//? <Navigate/>  component   
// to achieve private routing we go to the hoc 