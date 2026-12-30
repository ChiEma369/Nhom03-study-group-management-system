import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../app/(main)/layout'
import AuthLayout from '../app/(auth)/layout'
import LoginPage from '../app/(auth)/login/page'
import RegisterPage from '../app/(auth)/register/page'
import ProfilePage from '../app/(main)/profile/page'

// Trang tạm trong lúc chưa xây dựng giao diện
function PlaceholderPage({ title }) {
    return (
        <div className="rounded-2xl border border-[#E2E1DC] bg-white p-8">
            <h1 className="text-xl font-bold text-[#1B1C19]">
                {title}
            </h1>

            <p className="mt-2 text-sm text-[#58645C]">
                Trang đang được xây dựng.
            </p>
        </div>
    )
}

function AppRoutes() {
    return (
        <Routes>
            {/* Các trang xác thực */}
            <Route element={<AuthLayout />}>
                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />
            </Route>

            {/* Các trang chính */}
            <Route element={<MainLayout />}>
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="/dashboard"
                    element={<PlaceholderPage title="Trang chủ" />}
                />

                <Route
                    path="/explore-groups"
                    element={<PlaceholderPage title="Khám phá nhóm" />}
                />

                <Route
                    path="/my-groups"
                    element={<PlaceholderPage title="Nhóm của tôi" />}
                />

                <Route
                    path="/find-members"
                    element={<PlaceholderPage title="Tìm thành viên" />}
                />

                <Route
                    path="/join-requests"
                    element={<PlaceholderPage title="Yêu cầu tham gia" />}
                />

                <Route
                    path="/invites"
                    element={<PlaceholderPage title="Lời mời" />}
                />

                <Route
                    path="/notifications"
                    element={<PlaceholderPage title="Thông báo" />}
                />

                <Route
                    path="/profile"
                    element={<ProfilePage />}
                />

                <Route
                    path="/create-group"
                    element={<PlaceholderPage title="Tạo nhóm" />}
                />

                <Route
                    path="/group-detail/:id"
                    element={<PlaceholderPage title="Chi tiết nhóm" />}
                />
            </Route>

            {/* Đường dẫn không tồn tại */}
            <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
            />
        </Routes>
    )
}

export default AppRoutes