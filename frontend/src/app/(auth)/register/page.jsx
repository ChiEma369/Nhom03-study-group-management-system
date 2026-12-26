import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom";
import {
    UserRound,
    Mail,
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
} from 'lucide-react'

export default function RegisterPage() {
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [formData, setFormData] = useState({
        fullName: '',
        studentCode: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    })

    const [fieldErrors, setFieldErrors] = useState({})
    function validateField(name, value, data = formData) {
        switch (name) {
            case 'fullName':
                return value.trim() ? '' : 'Vui lòng nhập họ và tên.'

            case 'studentCode':
                return value.trim() ? '' : 'Vui lòng nhập mã sinh viên.'

            case 'email':
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                    ? ''
                    : 'Email không hợp lệ.'

            case 'phone':
                return /^(0|\+84)\d{9,10}$/.test(value)
                    ? ''
                    : 'Số điện thoại không hợp lệ.'

            case 'password':
                return value.length >= 8
                    ? ''
                    : 'Mật khẩu phải có ít nhất 8 ký tự.'

            case 'confirmPassword':
                return value === data.password
                    ? ''
                    : 'Mật khẩu xác nhận không khớp.'

            default:
                return ''
        }
    }

    function handleChange(event) {
        const { name, value } = event.target

        const updatedData = {
            ...formData,
            [name]: value,
        }

        setFormData(updatedData)

        // Kiểm tra ngay khi người dùng nhập
        setFieldErrors(prev => ({
            ...prev,
            [name]: validateField(name, value, updatedData),
        }))

        // Nếu mật khẩu thay đổi, kiểm tra lại mật khẩu xác nhận
        if (name === 'password' || name === 'confirmPassword') {
            setFieldErrors(prev => ({
                ...prev,
                [name]: validateField(name, value, updatedData),
                confirmPassword: updatedData.confirmPassword
                    ? validateField(
                        'confirmPassword',
                        updatedData.confirmPassword,
                        updatedData
                    )
                    : '',
            }))
        }
    }
    async function handleSubmit(event) {
        event.preventDefault()
        setError('')

        const form = new FormData(event.currentTarget)

        const fullName = String(form.get('fullName') || '').trim()
        const studentCode = String(form.get('studentCode') || '').trim()
        const email = String(form.get('email') || '').trim()
        const phone = String(form.get('phone') || '').trim()
        const password = String(form.get('password') || '')
        const confirmPassword = String(form.get('confirmPassword') || '')

        const data = {
            fullName,
            studentCode,
            email,
            phone,
            password,
            confirmPassword,
        }

        // Kiểm tra tất cả trường trước khi gửi
        const errors = {}

        Object.keys(data).forEach((name) => {
            const message = validateField(name, data[name], data)

            if (message) {
                errors[name] = message
            }
        })

        setFieldErrors(errors)

        if (Object.keys(errors).length > 0) {
            return
        }

        setLoading(true)

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: fullName,
                    student_code: studentCode,
                    email,
                    phone,
                    password,
                }),
            })

            const result = await response.json()

            if (!response.ok || result.success === false) {
                throw new Error(result.message || 'Đăng ký thất bại.')
            }

            navigate(
                `/login?registered=true&email=${encodeURIComponent(email)}`,
                { replace: true }
            )
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Đăng ký thất bại.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight text-[#1b1c19] sm:text-[28px]">
                    Tạo tài khoản mới
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#727973]">
                    Điền thông tin bên dưới để tham gia cộng đồng học tập của chúng tôi.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">

                <div>
                    <label htmlFor="fullName" className="mb-2 block text-xs font-medium text-[#414844]">
                        Họ và tên
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <UserRound size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="fullName"
                            name="fullName"
                            required
                            autoComplete="name"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Nhập họ và tên"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.fullName && (
                            <p className="mt-1 text-xs text-red-500">{fieldErrors.fullName}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="studentCode" className="mb-2 block text-xs font-medium text-[#414844]">
                        Mã sinh viên
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <UserRound size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="studentCode"
                            name="studentCode"
                            required
                            value={formData.studentCode}
                            onChange={handleChange}
                            placeholder="Nhập mã sinh viên"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.studentCode && (
                            <p className="mt-1 text-xs text-red-500">{fieldErrors.studentCode}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="email" className="mb-2 block text-xs font-medium text-[#414844]">
                        Email
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <Mail size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Nhập email"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.email && (
                            <p className="mt-1 text-xs text-red-500">
                                {fieldErrors.email}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="phone" className="mb-2 block text-xs font-medium text-[#414844]">
                        Số điện thoại
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <Phone size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Nhập số điện thoại"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.phone && (
                            <p className="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>
                        )}
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block text-xs font-medium text-[#414844]">
                        Mật khẩu
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <LockKeyhole size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={8}
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Ít nhất 8 ký tự"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.password && (
                            <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>
                        )}
                        <button type="button" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="mb-2 block text-xs font-medium text-[#414844]">
                        Xác nhận mật khẩu
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#e9e7df] bg-[#faf9f6] px-4 focus-within:border-[#416352]">
                        <LockKeyhole size={18} className="shrink-0 text-[#727973]" />
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            required
                            minLength={8}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Nhập lại mật khẩu"
                            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#a8ada9]"
                        />

                        {fieldErrors.confirmPassword && (
                            <p className="mt-1 text-xs text-red-500">
                                {fieldErrors.confirmPassword}
                            </p>
                        )}
                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                            {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {error && (
                    <div role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#416352] px-4 text-sm font-semibold text-white transition hover:bg-[#345343] disabled:opacity-60"
                >
                    {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
                    {!loading && <ArrowRight size={18} />}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-gray-600">
                Đã có tài khoản?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-[#416352] hover:underline"
                >
                    Đăng nhập ngay
                </Link>
            </p>
        </>
    )
}