import React, { useEffect, useState } from 'react'
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { X } from 'lucide-react';
import { toast } from "react-hot-toast"
import axios from "axios"

export default function Suppliers() {
    const [addModal, setAddModal] = useState(false)
    const [editSupplier, setEditSupplier] = useState(false)
    const [error, setError] = useState()
    const [suppliers, setSuppliers] = useState([])
    const [search, setSearch] = useState("")
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    })

    // handle update
    async function handleUpdate() {

    }

    //handleEdit
    function handleEdit(supplier) {
        setFormData({
            name: supplier?.name,
            email: supplier?.email,
            phone: supplier?.phone,
            address: supplier?.address
        })
        setEditSupplier(supplier._id)
        setAddModal(true)
    }

    // closemodal
    function closeModal() {
        setAddModal(false)
        setFormData({
            name: "",
            email: "",
            phone: "",
            address: ""
        })
        setEditSupplier(null)
    }


    // filterRecords
    const filterData = suppliers.filter((supplier) => {
        const searchableContent = `${supplier.name} ${supplier.email} ${supplier.address}`
        return searchableContent.toLowerCase().includes(search.toLowerCase())
    })
    // handleChange
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    // handlesubmit
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (editSupplier) {
            try {
                console.log(editSupplier)
                const { data } = await axios.put(`http://localhost:8000/api/v1/supplier/update/${editSupplier}`,
                    formData
                )
                if (data?.status) {
                    toast.success(data?.message)
                    setAddModal(false)
                    getSuppliers()


                }

            } catch (error) {
                console.log(error?.response?.data?.message)
            }
        }

        else {
            try {
                const { data } = await axios.post(`http://localhost:8000/api/v1/supplier/add`, formData)

                if (data?.success) {
                    toast.success(data?.message)
                    setFormData({ name: '', email: '', phone: '', address: '' })
                    getSuppliers()
                    setEditSupplier(false)
                }
            } catch (error) {
                setError(error.response.data.message)
            }
        }


    }

    // HANDLEDELETE
    async function handleDelete(id) {
        console.log(id)
        try {
            const { data } = await axios.delete(`http://localhost:8000/api/v1/supplier/delete/${id}`)

            if (data?.success) {
                toast.success("Supplier deleted successfully!")
                getSuppliers()
            }
        } catch (error) {
            setError(error.response.data.message)
        }
    }

    async function getSuppliers() {
        try {
            const { data } = await axios.get(`http://localhost:8000/api/v1/supplier/all`)
            setSuppliers(data?.suppliers)
        } catch (error) {
            console.log(error)
        }
    }



    useEffect(() => {
        getSuppliers()
    }, [])
    return (
        <>
            {/* modal */}
            {
                addModal && (
                    <div className='fixed top-0 left-0  w-full h-full bg-black/50 flex justify-center items-center'>
                        <div className='bg-white p-4 relative rounded shadow-md w-1/3'>
                            <h1 className='font-bold text-xl'> {editSupplier ? "Edit Supplier" : "Add Supplier"} </h1>
                            <span></span>
                            <button className='absolute font-bold top-4 right-4 text-lg cursor-pointer'
                                onClick={() => closeModal()}><X /></button>
                            <form className='flex flex-col gap-4 mt-4' onSubmit={handleSubmit}>
                                <input type="text" placeholder='Supplier name' className='border p-2 w-full rounded'
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}

                                />
                                <input type="email" placeholder='Supplier email' className='border p-2 w-full rounded'
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange} />
                                <input type="text" placeholder='Supplier phone' className='border p-2 w-full rounded'

                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange} />
                                <input type="text" placeholder='Supplier address' className='border p-2 w-full rounded'
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange} />
                                {editSupplier ?
                                    <div className='flex space-x-1'>
                                        <button className='bg-green-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-green-700
                            '
                                        > Save</button>
                                        <button className='bg-red-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-red-700
                             '
                                            onClick={closeModal}
                                        > Cancel</button>
                                    </div>
                                    : <button className='bg-green-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-green-700
                            '> Add Supplier</button>}
                            </form>
                        </div>
                    </div>
                )
            }


            <div className='p-4  '>
                <div className='w-full h-full flex flex-col'>
                    <h1 className='text-2xl text-center md:text-left font-bold mb-5 font-sans'>
                        Supplier Management
                    </h1>
                    <div className='flex justify-between items-center' >
                        <input type="text" placeholder='Search' className='border p-2 bg-white rounded'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button className='bg-amber-700 text-white px-4 py-1 hover:bg-amber-800 hover:cursor-pointer rounded' onClick={() => setAddModal(true)}>
                            Add Supplier
                        </button>
                    </div>
                    <div className='bg-white p-3 rounded-md mt-2'>
                        <table className='w-full border border-gray-200 border-collapse  bg-white p-10 '>
                            <thead>
                                <tr>
                                    <th className='border bg-gray-200 p-1'>Name</th>
                                    <th className='border bg-gray-200 p-1'>Email</th>
                                    <th className='border bg-gray-200 p-1'>Phone</th>
                                    <th className='border bg-gray-200 p-1'>Address</th>
                                    <th className='border bg-gray-200 p-1'>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    filterData && filterData.length > 0
                                        ? <>
                                            {filterData.map((supplier, i) => <tr key={i}>
                                                <td className='border  border-gray-200  p-1'>{supplier?.name}</td>
                                                <td className='border  border-gray-200 p-1'>{supplier?.email}</td>
                                                <td className='border  border-gray-200 p-1'>{supplier?.phone}</td>
                                                <td className='border  border-gray-200 p-1'>{supplier?.address}</td>
                                                <td className='md:space-x-2 space-y-1 border flex   border-gray-200 p-2'>
                                                    <CiEdit className='text-3xl font-bold text-green-600 hover:text-green-800
                                            hover:cursor-pointer'
                                                        onClick={() => {
                                                            handleEdit(supplier)
                                                        }}
                                                    />
                                                    < MdDeleteOutline className='text-3xl text-red-600 hover:text-red-700
                                            hover:cursor-pointer'
                                                        onClick={() => {
                                                            if (window.confirm("Are you sure to delete?")) {
                                                                handleDelete(supplier._id)
                                                            }
                                                        }}

                                                    />
                                                </td>
                                            </tr>)}
                                        </>
                                        : <>
                                            <tr>
                                                <td colSpan={'5'} className=' text-center p-4  text-2xl'>
                                                    No Supplier found</td>
                                            </tr>
                                        </>
                                }
                            </tbody>

                        </table>
                    </div>


                </div>
            </div>
        </>

    )
}
