import { useEffect, useState } from 'react'
import { useAuth } from '../../../../contexts/AuthContext'
import ProfileForm from '../../../components/profile/ProfileForm'
import FindGroupCard from '../../../components/profile/FindGroupCard'

const getInitialFormData = (user) => ({
    phone: user?.phone || '',
    major: user?.major || '',
    year_of_study: user?.year_of_study ?? '',
    bio: user?.bio || '',
    group_goal: user?.group_goal || '',
    interests: user?.interests || [],
    skills: user?.skills || [],
})

function ProfilePage() {
    const { user, loading, refreshProfile } = useAuth()

    const [formData, setFormData] = useState(() =>
        getInitialFormData(user)
    )
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [isUpdatingLooking, setIsUpdatingLooking] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Đồng bộ dữ liệu form khi thông tin user thay đổi
    useEffect(() => {
        if (user) {
            setFormData(getInitialFormData(user))
        }
    }, [user])

    // Cập nhật giá trị trong form
    const handleChange = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    // Quay lại dữ liệu ban đầu
    const handleCancel = () => {
        setFormData(getInitialFormData(user))
        setIsEditing(false)
        setError('')
        setSuccess('')
    }

    // Gửi dữ liệu cập nhật lên Backend
    const updateProfile = async (data) => {
        const token = localStorage.getItem('access_token')

        if (!token) {
            throw new Error('Phiên đăng nhập không hợp lệ.')
        }

        const response = await fetch('/api/profiles/me', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        })

        const result = await response.json()

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Không thể cập nhật hồ sơ.'
            )
        }

        return result.data
    }

    // Lưu thông tin hồ sơ
    const handleSave = async () => {
        try {
            setIsSaving(true)
            setError('')
            setSuccess('')

            const data = {
                phone: formData.phone.trim(),
                major: formData.major.trim(),
                year_of_study:
                    formData.year_of_study === ''
                        ? null
                        : Number(formData.year_of_study),
                bio: formData.bio.trim(),
                group_goal: formData.group_goal.trim(),
                interests: formData.interests,
                skills: formData.skills,
            }

            await updateProfile(data)
            await refreshProfile()

            setIsEditing(false)
            setSuccess('Cập nhật hồ sơ thành công.')
        } catch (err) {
            setError(err.message || 'Đã xảy ra lỗi khi lưu hồ sơ.')
        } finally {
            setIsSaving(false)
        }
    }

    // Bật hoặc tắt chế độ tìm nhóm
    const handleToggleLooking = async (nextValue) => {
        try {
            setIsUpdatingLooking(true)
            setError('')
            setSuccess('')

            await updateProfile({
                looking_for_group: nextValue,
            })

            await refreshProfile()
        } catch (err) {
            setError(
                err.message || 'Không thể cập nhật chế độ tìm nhóm.'
            )
        } finally {
            setIsUpdatingLooking(false)
        }
    }

    if (loading) {
        return (
            <div className="rounded-2xl border border-[#E2E1DC] bg-white p-8">
                Đang tải thông tin hồ sơ...
            </div>
        )
    }

    if (!user) {
        return (
            <div className="rounded-2xl border border-[#E2E1DC] bg-white p-8">
                Không tìm thấy thông tin hồ sơ.
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#292D26]">
                    Hồ sơ cá nhân
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Quản lý thông tin cá nhân và thiết lập tìm nhóm.
                </p>
            </div>

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {success && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    <p>{success}</p>

                    <button
                        type="button"
                        onClick={() => setSuccess('')}
                        aria-label="Đóng thông báo"
                        className="shrink-0 rounded-md px-2 py-1 text-lg leading-none text-green-700 transition hover:bg-green-100 hover:text-green-900"
                    >
                        ×
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <ProfileForm
                        user={user}
                        formData={formData}
                        isEditing={isEditing}
                        isSaving={isSaving}
                        onEdit={() => {
                            setIsEditing(true)
                            setError('')
                            setSuccess('')
                        }}
                        onCancel={handleCancel}
                        onChange={handleChange}
                        onSave={handleSave}
                    />
                </div>

                <div>
                    <FindGroupCard
                        lookingForGroup={user.looking_for_group}
                        isUpdating={isUpdatingLooking}
                        onToggle={handleToggleLooking}
                    />
                </div>
            </div>
        </div>
    )
}

export default ProfilePage