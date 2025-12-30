import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function ProtectedRoutes({ children, requireRole }) {
    const { user } = useAuth()
    const navigate = useNavigate()
    useEffect(() => {
        if (!user) {
            navigate("/login")
            return;
        }
        if (!requireRole.includes(user.role)) {
            navigate("/unathorised")
            return;
        }


    }, [user, navigate, requireRole])

    if (!user) return null;
    if (!requireRole.includes(user.role)) return null
    return children
}
