import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from "react-router-dom"

export default function Logout() {
  const navigate = useNavigate()
   const {logout} =useAuth()
   logout()
   navigate("/login")
  return (
    <div>
       
    </div>
  )
}
