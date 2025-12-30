import axios from 'axios'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";

export default function Categories() {
    const [id,setId] = useState("")
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [categories, setCategories] = useState([])
    const [error, setError] = useState(null)
    const [editCategory, setEditCategory] = useState(false)
    // handleCancel
    function handleCancel() {
        setName("")
        setDescription("")
        setEditCategory(false)
    }

    // http://localhost:8000/api/v1/category

    function handleEdit(cat) {
        setEditCategory(true)
        setId(cat._id)
        setName(cat.name)
        setDescription(cat.description)
    }

    // delete category
    async function handleDelete(id) {
        console.log(id)
        try {
            const { data } = await axios.delete(`https://inventory-backend1-6ckn.onrender.com/api/v1/category/${id}`)
            console.log(data)
            if (data.status) {
                toast.success(data?.message)
                getCategories()
            }
        } catch (error) {
            setError(error?.response?.data?.message)
        }
    }

    async function getCategories() {
        try {
            const { data } = await axios.get(`https://inventory-backend1-6ckn.onrender.com/api/v1/category/all`)
            // console.log(data)
            if (data.status) {
                setCategories(data.categories)
            }
        } catch (error) {
            setError(error?.response?.data?.message)
        }
    }

    useEffect(() => {
        getCategories()
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            if (editCategory) {
                // console.log(name,description)
                 const { data } = await axios.put(`https://inventory-backend1-6ckn.onrender.com/api/v1/category/update/${id}`, {
                    name, description
                })

                console.log(data)
                if(data?.status)
                {
                    setName("")
                    setDescription("")
                    toast.success(data.message)
                    getCategories()  
                }
            }

            else {
                const { data } = await axios.post(`https://inventory-backend1-6ckn.onrender.com/api/v1/category/add`, {
                    name, description
                })
                if (data.status) {
                    setName("")
                    setDescription("")
                    toast.success(data.message)
                    getCategories()
                }
            }


        } catch (error) {
            setError(error?.response?.data?.message)
        }

    }
    return (

        <div className='p-4  '>
            <div className='flex  flex-col'>
                <h1 className='text-2xl text-center md:text-left font-bold mb-5 font-sans'>Category Management</h1>
            </div>
            <div className='flex flex-col md:flex-row space-y-2'>
                <div className='md:w-1/3'>

                    <div className='flex flex-col lg:flex-row gap-4'>
                        <div className='bg-white shadow-md rounded-lg  p-4 md:w-[90%]  w-full'>

                            <h2 className='text-center text-2xl font-bold mb-4'>
                                {editCategory ? "Edit Category" : "Add Category"}
                            </h2>
                            <span style={{ color: "red", fontWeight: "bold", padding: "5px 0px", }}>{error}</span>

                            <form className='space-y-2' onSubmit={handleSubmit}>
                                <div>
                                    <input
                                        type="text"
                                        placeholder='Category name'
                                        className='border w-full p-2 rounded-md'
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />

                                </div>
                                <div>
                                    <input
                                        type="text"
                                        placeholder='Category description'
                                        className='border w-full p-2 rounded-md'
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>

                                {editCategory ?
                                    <div className='flex space-x-1'>
                                        <button className='bg-green-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-green-700
                            '
                                            onClick={handleSubmit}
                                        > Save</button>
                                        <button className='bg-red-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-red-700
                             '
                                            onClick={handleCancel}
                                        > Cancel</button>
                                    </div>
                                    : <button className='bg-green-600 text-white p-2 w-full rounded-md
                             cursor-pointer hover:bg-green-700
                            '> Submit</button>}

                            </form>
                        </div>


                    </div>
                </div>
                <div className='md:w-2/3'>
                    <div className='bg-white p-4 rounded-md'>
                        {/* table */}
                        <table className='w-full border-collapse border border-gray-200 '>
                            <thead>
                                <tr className='border-gray-100'>
                                    <th className='border  bg-gray-200 p-2'>Category Name</th>
                                    <th className='border  bg-gray-200 p-2'>Description</th>
                                    <th className='border  bg-gray-200 p-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    categories.map((cat, i) => <tr key={i}>
                                        <td className='border border-gray-200 p-2'>{cat.name}</td>
                                        <td className='border border-gray-200 p-2'>{cat.description}</td>
                                        <td className='md:space-x-2 space-y-1 border flex   border-gray-200 p-2'>
                                            <CiEdit className='text-3xl font-bold text-green-600 hover:text-green-800
                                            hover:cursor-pointer'
                                                onClick={() => handleEdit(cat)}
                                            />
                                            < MdDeleteOutline className='text-3xl text-red-600 hover:text-red-700
                                            hover:cursor-pointer' onClick={() => {
                                                    if (window.confirm("Are you sure to delete?")) {
                                                        handleDelete(cat._id)
                                                    }
                                                }} />
                                        </td>
                                    </tr>)
                                }
                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    )
}
