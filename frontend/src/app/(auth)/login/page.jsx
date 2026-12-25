import { useState } from 'react'
import { useAuth } from '../../../../contexts/AuthContext'
import { Link } from 'react-router-dom'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    LoaderCircle,
    AlertCircle,
    CheckCircle2,
} from 'lucide-react'

export default function LoginPage() {
    const navigate = useNavigate()
    const { refreshProfile } = useAuth()
    const [searchParams] = useSearchParams()

    const [account, setAccount] = useState(searchParams.get('email') || '')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const registered = searchParams.get('registered') === 'true'

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')

        // Kiểm tra dữ liệu đầu vào
        if (!account.trim()) {
            setError('Vui lòng nhập email hoặc mã sinh viên.')
            return
        }

        if (!password) {
            setError('Vui lòng nhập mật khẩu.')
            return
        }

        try {
            setLoading(true)

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    account: account.trim(),
                    password,
                }),
            })

            const result = await response.json()

            if (!response.ok || result.success === false) {
                throw new Error(result.message || 'Đăng nhập thất bại.')
            }

            const session = result.data?.session
            const user = result.data?.user

            if (!session?.access_token) {
                throw new Error('Không nhận được access token từ máy chủ.')
            }

            // Lưu access token
            localStorage.setItem('access_token', session.access_token)

            // Lấy hồ sơ thật từ bảng profiles
            await refreshProfile()

            // Chuyển đến trang chính
            navigate('/', { replace: true })
        } catch (err) {
            setError(err.message || 'Không thể kết nối đến máy chủ.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full">
            {/* Tiêu đề */}
            <div className="mb-7">
                <h2 className="text-2xl font-bold tracking-tight text-[#416352]">
                    Chào mừng trở lại!
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#727973]">
                    Đăng nhập để tiếp tục hành trình học tập cùng cộng đồng.
                </p>
            </div>

            {/* Thông báo đăng ký thành công */}
            {registered && (
                <div className="mb-5 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />

                    <p>
                        Đăng ký tài khoản thành công. Vui lòng đăng nhập để tiếp tục.
                    </p>
                </div>
            )}

            {/* Thông báo lỗi */}
            {error && (
                <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />

                    <p>{error}</p>
                </div>
            )}

            {/* Form đăng nhập */}
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Tài khoản */}
                <div>
                    <label
                        htmlFor="account"
                        className="mb-2 block text-sm font-semibold text-[#333d37]"
                    >
                        Email hoặc số điện thoại
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-[10px] border border-[#e6e4dc] bg-[#faf9f5] px-4 transition focus-within:border-[#416352] focus-within:ring-3 focus-within:ring-[#416352]/15">
                        <Mail size={18} className="shrink-0 text-[#416352]" />

                        <input
                            id="account"
                            name="account"
                            type="text"
                            autoComplete="username"
                            placeholder="Nhập email hoặc số điện thoại"
                            value={account}
                            onChange={(event) => setAccount(event.target.value)}
                            disabled={loading}
                            className="h-full w-full bg-transparent text-sm text-[#333d37] outline-none placeholder:text-[#a4aaa5] disabled:opacity-60"
                        />
                    </div>
                </div>

                {/* Mật khẩu */}
                <div>
                    <label
                        htmlFor="password"
                        className="mb-2 block text-sm font-semibold text-[#333d37]"
                    >
                        Mật khẩu
                    </label>

                    <div className="flex h-12 items-center gap-3 rounded-[10px] border border-[#e6e4dc] bg-[#faf9f5] px-4 transition focus-within:border-[#416352] focus-within:ring-3 focus-within:ring-[#416352]/15">
                        <Lock size={18} className="shrink-0 text-[#416352]" />

                        <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            placeholder="Nhập mật khẩu"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            disabled={loading}
                            className="h-full w-full bg-transparent text-sm text-[#333d37] outline-none placeholder:text-[#a4aaa5] disabled:opacity-60"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={loading}
                            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            className="shrink-0 text-[#727973] transition hover:text-[#416352]"
                        >
                            {showPassword ? (
                                <EyeOff size={18} />
                            ) : (
                                <Eye size={18} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Quên mật khẩu */}
                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => setError('Chức năng quên mật khẩu hiện chưa được triển khai.')}
                        className="text-sm font-medium text-[#416352] transition hover:underline"
                    >
                        Quên mật khẩu?
                    </button>
                </div>

                {/* Nút đăng nhập */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#416352] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#345140] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {loading ? (
                        <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Đang đăng nhập...
                        </>
                    ) : (
                        'Đăng nhập'
                    )}
                </button>
            </form>
            <div className="mt-5 text-center text-sm">
                <span className="text-[#727973]">
                    Chưa có tài khoản?
                </span>{' '}
                <Link
                    to="/register"
                    className="font-semibold text-[#416352] hover:underline"
                >
                    Đăng ký ngay
                </Link>
            </div>
        </div>
    )
}