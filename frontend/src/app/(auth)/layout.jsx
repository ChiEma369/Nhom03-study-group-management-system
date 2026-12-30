import { Outlet } from 'react-router-dom'
import { Sparkles, Leaf } from 'lucide-react'
import AuthTabs from '../../components/common/AuthTabs'

export default function AuthLayout() {
    return (
        <main className="min-h-screen w-full bg-[#f5f4ef]">
            <div className="grid min-h-screen w-full grid-cols-1 overflow-hidden bg-white lg:grid-cols-[45%_55%]">
                {/* LEFT PANEL */}
                <section className="relative flex min-w-0 flex-col justify-center overflow-hidden bg-[#f5f4ef] px-8 py-10 lg:px-12">
                    {/* Logo góc trên bên trái */}
                    {/* Logo LearnNest */}
                    <div className="absolute left-8 top-8 z-20 flex items-center gap-3 lg:left-12 lg:top-10">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d5f1df]">
                            <Leaf
                                size={25}
                                strokeWidth={2.2}
                                className="text-[#416352]"
                            />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-[#416352]">
                            LearnNest
                        </span>
                    </div>
                    <div className="pointer-events-none absolute -left-20 bottom-[-100px] h-64 w-64 rounded-full bg-[#bdeece]/40 blur-3xl" />

                    <div className="pointer-events-none absolute right-0 top-[-100px] h-64 w-64 rounded-full bg-[#bdeece]/40 blur-3xl" />

                    <div className="relative z-10">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c5e8d1] bg-[#d5f1df] px-3 py-1.5 text-[10px] font-medium text-[#416352] sm:text-xs">
                            Cộng đồng học tập #2 cho sinh viên
                        </div>

                        <h1 className="max-w-md text-2xl font-bold leading-tight tracking-tight text-[#416352] sm:text-3xl">
                            Cùng học, Cùng tiến bộ
                        </h1>

                        <p className="mt-3 max-w-md text-xs leading-[1.8] text-[#727973] sm:text-sm">
                            Kết nối bạn học, xây dựng nhóm, chia sẻ tài liệu
                            và cùng nhau chinh phục những mục tiêu học tập.
                        </p>

                        <img
                            src="/imgs/nhóm 2.png"
                            alt="Nhóm sinh viên cùng học tập"
                            className="mt-7 block h-auto w-full rounded-[20px] object-contain"
                        />

                    </div>
                </section>

                {/* RIGHT PANEL */}
                <section className="flex min-w-0 items-center justify-center bg-white px-6 py-10 sm:px-10">
                    <div className="w-full max-w-[420px]">

                        <AuthTabs />

                        <Outlet />

                    </div>
                </section>

            </div>
        </main>
    )
}