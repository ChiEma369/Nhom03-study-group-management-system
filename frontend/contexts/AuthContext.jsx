import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUserState] = useState(null)
    const [loading, setLoading] = useState(true)

    // Cập nhật user và đồng bộ với localStorage
    const setUser = useCallback((nextUser) => {
        setUserState((currentUser) => {
            const updatedUser =
                typeof nextUser === 'function'
                    ? nextUser(currentUser)
                    : nextUser

            if (updatedUser) {
                localStorage.setItem('user', JSON.stringify(updatedUser))
            } else {
                localStorage.removeItem('user')
            }

            return updatedUser
        })
    }, [])

    // Lấy hồ sơ người dùng từ Backend
    const refreshProfile = useCallback(async () => {
        const token = localStorage.getItem('access_token')

        if (!token) {
            throw new Error('Không tìm thấy access token')
        }

        const response = await fetch('/api/profiles/me', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        const result = await response.json()

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Không thể lấy hồ sơ người dùng'
            )
        }

        setUser(result.data)

        return result.data
    }, [setUser])

    // Đăng xuất
    const logout = useCallback(() => {
        localStorage.removeItem('access_token')
        setUser(null)
    }, [setUser])

    // Kiểm tra phiên đăng nhập khi ứng dụng khởi động
    useEffect(() => {
        let isMounted = true

        const initializeAuth = async () => {
            const token = localStorage.getItem('access_token')

            if (!token) {
                setUser(null)
                setLoading(false)
                return
            }

            try {
                // Bước 1: Kiểm tra token
                const response = await fetch('/api/auth/me', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })

                if (response.status === 401 || response.status === 403) {
                    localStorage.removeItem('access_token')
                    setUser(null)
                    return
                }

                if (!response.ok) {
                    throw new Error('Không thể xác thực tài khoản')
                }

                const result = await response.json()

                if (!result.success) {
                    localStorage.removeItem('access_token')
                    setUser(null)
                    return
                }

                // Bước 2: Lấy hồ sơ đầy đủ
                await refreshProfile()
            } catch (error) {
                console.error('Lỗi khởi tạo đăng nhập:', error)

                if (isMounted) {
                    setUser(null)
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        initializeAuth()

        return () => {
            isMounted = false
        }
    }, [refreshProfile, setUser])

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                logout,
                refreshProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth phải được sử dụng bên trong AuthProvider')
    }

    return context
}