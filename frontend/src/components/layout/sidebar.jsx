
import { NavLink } from 'react-router-dom'
import {
    Leaf, House, BookOpen, Users, UserRoundSearch, ClipboardList, Mail, Bell, UserRound,
} from 'lucide-react'

const workspaceItems = [
    { label: 'Trang chủ', path: '/dashboard', icon: House },
    { label: 'Khám phá nhóm', path: '/explore-groups', icon: BookOpen },
    { label: 'Nhóm của tôi', path: '/my-groups', icon: Users },
    { label: 'Tìm thành viên', path: '/find-members', icon: UserRoundSearch },
]

const accountItems = [
    { label: 'Yêu cầu tham gia', path: '/join-requests', icon: ClipboardList, badge: 3, },
    { label: 'Lời mời', path: '/invites', icon: Mail, badge: 2 },
    { label: 'Thông báo', path: '/notifications', icon: Bell },
    { label: 'Hồ sơ cá nhân', path: '/profile', icon: UserRound },
]

function SidebarItem({ item }) {
    const Icon = item.icon

    return (
        <NavLink
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
                `flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${isActive
                    ? 'bg-[#BDEECE] font-semibold text-[#1B1C19]'
                    : 'text-[#1B1C19] hover:bg-[#F0F0E9]'
                }`
            }
        >
            <Icon size={19} strokeWidth={1.9} className="shrink-0" />

            <span className="min-w-0 flex-1">{item.label}</span>

            {item.badge && (
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#BDEECE] px-1.5 text-xs font-medium text-[#28533F]">
                    {item.badge}
                </span>
            )}
        </NavLink>
    )
}

function SidebarSection({ title, items }) {
    return (
        <section>
            <h2 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-[#58645C]">
                {title}
            </h2>

            <div className="space-y-1">
                {items.map((item) => (
                    <SidebarItem key={item.path} item={item} />
                ))}
            </div>
        </section>
    )
}

function Sidebar() {
    return (
        <aside className="flex min-h-screen w-60 shrink-0 flex-col border-r border-[#E2E1DC] bg-[#FAF9F4] px-5 py-6">
            {/* Logo */}
            <div className="flex items-start gap-3 px-1">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#BDEECE] text-[#28533F]">
                    <Leaf size={21} strokeWidth={2} />
                </div>

                <div>
                    <h1 className="font-heading text-base font-bold leading-5 text-[#1B1C19]">
                        LearnNest
                    </h1>
                    <p className="mt-0.5 text-xs leading-4 text-[#58645C]">
                        Cùng học, cùng tiến bộ
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="mt-7 space-y-7">
                <SidebarSection
                    title="Không gian học tập"
                    items={workspaceItems}
                />

                <SidebarSection
                    title="Hộp thư & tài khoản"
                    items={accountItems}
                />
            </nav>
        </aside>
    )
}

export default Sidebar
