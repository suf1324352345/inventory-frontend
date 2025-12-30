
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './auth/Login'
import { Toaster } from 'react-hot-toast';
import Root from './protected/Root';
import ProtectedRoutes from './protected/ProtectedRoutes';
import AdminDashboard from './pages/AdminDashboard';
import Categories from './pages/Categories';
import Products from './pages/Products';
import Suppliers from './pages/Suppliers';
import Orders from './pages/Orders';
import Users from './pages/Users';
import Logout from './pages/Logout';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import CustomerProducts from './components/CustomerProducts';
import CustomerProfile from './components/CustomerProfile';
import CustomerOrders from './components/CustomerOrders';


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Root />} />
        <Route path='/admin/dashboard/'
          element={<ProtectedRoutes requireRole={["admin"]} >
            <AdminDashboard />
          </ProtectedRoutes>} >

          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<Profile />} />
          <Route path="logout" element={<Logout />} />

        </Route>



        <Route path='/customer/dashboard' element={<AdminDashboard/>}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<CustomerProducts />} />
          <Route path="orders" element={<CustomerOrders />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="logout" element={<Logout />} />

        </Route>



        <Route path='/login' element={<Login />} />
        <Route path='/unauthorised' element={<h1>Unauthorised route</h1>} />
      </Routes>
      <Toaster />

    </>
  )
}

export default App
