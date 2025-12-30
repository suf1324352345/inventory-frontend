import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <>
         <div className='flex'>
            <div className='fixed'>
               <Sidebar />
            </div>
            <div className='bg-gray-100  min-h-screen flex-1 ml-16 md:ml-64 z-30 '>
               <Outlet/>
            </div>
         </div>
    </>
  )
}
