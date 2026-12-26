import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
    ChevronRight,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
} from 'lucide-react'
import { useAuth } from '../../../contexts/AuthContext'

const pageNames = {
    '/dashboard': 'Trang chủ',
    '/explore-groups': 'Khám phá nhóm',
    '/my-groups': 'Nhóm của tôi',
    '/find-members': 'Tìm thành viên',
    '/join-requests': 'Yêu cầu tham gia',
    '/invites': 'Lời mời',
    '/notifications': 'Thông báo',
    '/profile': 'Hồ sơ cá nhân',
    '/create-group': 'Tạo nhóm',
    '/group-detail': 'Chi tiết nhóm',
}

function Header() {
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const { user, logout } = useAuth()

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const menuRef = useRef(null)
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])
    const currentPage =
        pageNames[pathname] ||
        (pathname.startsWith('/group-detail/')
            ? 'Chi tiết nhóm'
            : 'Không gian học tập')

    const fullName = user?.full_name || 'Người dùng'
    const avatarUrl = user?.avatar_url

    const firstLetter = fullName.trim().split(/\s+/).pop()?.charAt(0).toUpperCase()

    const handleLogout = () => {
        logout()
        setIsMenuOpen(false)
        navigate('/login', { replace: true })
    }

    return (
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#E2E1DC] bg-[#FAF9F4] px-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-3 text-sm">
                <span className="text-[#58645C]">
                    Không gian học tập
                </span>

                <ChevronRight
                    size={16}
                    className="text-[#717973]"
                />

                <span className="font-semibold text-[#3C604E]">
                    {currentPage}
                </span>
            </div>

            {/* User information */}
            <div ref={menuRef} className="relative">
                <button
                    type="button"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="flex items-center gap-3 rounded-lg py-1 pl-2 pr-2 transition-colors hover:bg-[#F0F0E9]"
                >
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt="Ảnh đại diện"
                            className="h-8 w-8 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE8DF] text-sm font-semibold text-[#3C604E]">
                            {firstLetter || 'U'}
                        </div>
                    )}

                    <span className="text-sm font-semibold text-[#1B1C19]">
                        {fullName}
                    </span>

                    <ChevronDown
                        size={16}
                        className={`text-[#58645C] transition-transform ${isMenuOpen ? 'rotate-180' : ''
                            }`}
                    />
                </button>

                {/* Dropdown menu */}
                {isMenuOpen && (
                    <div className="absolute right-0 top-full z-30 mt-2 w-64 overflow-hidden rounded-xl border border-[#E2E1DC] bg-white shadow-lg">
                        {/* User information */}
                        <div className="flex items-center gap-3 border-b border-[#E2E1DC] p-4">
                            {avatarUrl ? (
                                <img
                                    src={avatarUrl}
                                    alt="Ảnh đại diện"
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                            ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE8DF] text-base font-semibold text-[#3C604E]">
                                    {firstLetter || 'U'}
                                </div>
                            )}

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#1B1C19]">
                                    {fullName}
                                </p>

                                <p className="truncate text-xs text-[#717973]">
                                    {user?.email}
                                </p>
                            </div>
                        </div>

                        {/* Menu items */}
                        <div className="p-2">
                            <Link
                                to="/profile"
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#3C4540] transition-colors hover:bg-[#F0F0E9]"
                            >
                                <UserRound size={18} />
                                Hồ sơ cá nhân
                            </Link>

                            <button
                                type="button"
                                disabled
                                className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#A0A59F]"
                                title="Chức năng đang được phát triển"
                            >
                                <Settings size={18} />
                                Cài đặt tài khoản
                            </button>
                        </div>

                        <div className="border-t border-[#E2E1DC] p-2">
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50"
                            >
                                <LogOut size={18} />
                                Đăng xuất
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header