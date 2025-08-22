import React from 'react'
import AdminHeader from '../Component/AdminHeader'
import Sidebar from '../Component/Sidebar'
import { Outlet } from 'react-router-dom'
import AdminFooter from '../Component/AdminFooter'

const AdminMaster = () => {
  return (
    <>
    <AdminHeader></AdminHeader>
    <main>
      <Sidebar></Sidebar>
      <section className="right-side">
       <Outlet></Outlet>
      </section>
    </main>
    <AdminFooter></AdminFooter>
    </>
  )
}

export default AdminMaster