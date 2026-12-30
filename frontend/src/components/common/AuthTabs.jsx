import { NavLink } from 'react-router-dom'
import { UserRound, UserPlus } from 'lucide-react'

export default function AuthTabs() {
    const getClass = ({ isActive }) =>
        `flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm transition ${isActive
            ? 'bg-white font-semibold text-[#416352] shadow-sm'
            : 'font-medium text-[#727973] hover:text-[#416352]'
        }`

    return (
        <div className="mb-7 flex rounded-xl bg-[#f0efeb] p-1">
            <NavLink to="/login" className={getClass}>
                <UserRound size={17} />
                Đăng nhập
            </NavLink>

            <NavLink to="/register" className={getClass}>
                <UserPlus size={17} />
                Đăng ký
            </NavLink>
        </div>
    )
}