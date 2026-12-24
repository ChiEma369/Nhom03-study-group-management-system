import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/layout/sidebar'
import Header from '../../components/layout/header'

function MainLayout() {
    return (
        <div className="flex min-h-screen bg-[#FAF9F4]">
            <Sidebar />

            <div className="min-w-0 flex-1">
                <Header />

                <main className="min-h-[calc(100vh-64px)] p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout