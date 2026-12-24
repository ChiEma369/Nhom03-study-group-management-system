import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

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

    const currentPage =
        pageNames[pathname] ||
        (pathname.startsWith('/group-detail/')
            ? 'Chi tiết nhóm'
            : 'Không gian học tập')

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
            <Link
                to="/profile"
                className="flex items-center gap-3 rounded-lg py-1 pl-2 transition-colors hover:bg-[#F0F0E9]"
            >
                <img
                    src="https://i.pravatar.cc/80?img=12"
                    alt="Ảnh đại diện"
                    className="h-8 w-8 rounded-full object-cover"
                />

                <span className="text-sm font-semibold text-[#1B1C19]">
                    Nguyễn Văn Anh
                </span>
            </Link>
        </header>
    )
}

export default Header