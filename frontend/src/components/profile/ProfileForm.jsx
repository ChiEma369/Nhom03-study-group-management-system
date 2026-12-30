import {
    UserRound,
    Mail,
    GraduationCap,
    Phone,
    Pencil,
    Save,
    X,
    BookOpen,
    FileText,
    Target,
} from 'lucide-react'

import InterestSelector from './InterestSelector'

function ProfileForm({
    user,
    formData,
    isEditing,
    isSaving,
    onEdit,
    onCancel,
    onChange,
    onSave,
}) {
    const fullName = user.full_name || 'Chưa cập nhật'
    const firstLetter = fullName.trim().split(/\s+/).pop()?.charAt(0).toUpperCase()

    const inputClass =
        'w-full rounded-lg border border-[#E2E1DC] px-3 py-2.5 text-sm text-[#292D26] outline-none transition focus:border-[#78936F] focus:ring-2 focus:ring-[#78936F]/10 disabled:bg-[#F7F7F4] disabled:text-gray-600'

    const renderField = (label, value, icon, name, editable = true) => {
        const Icon = icon

        return (
            <div>
                <label className="mb-2 block text-sm font-medium text-[#55594F]">
                    {label}
                </label>

                <div className="relative">
                    {Icon && (
                        <Icon
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                    )}

                    <input
                        type="text"
                        value={value ?? ''}
                        disabled={!isEditing || !editable}
                        onChange={(event) =>
                            onChange(name, event.target.value)
                        }
                        className={`${inputClass} ${Icon ? 'pl-10' : ''}`}
                    />
                </div>
            </div>
        )
    }

    return (
        <div className="rounded-2xl border border-[#E2E1DC] bg-white p-6 shadow-sm">
            {/* Profile header */}
            <div className="flex flex-col gap-4 border-b border-[#EEEEEA] pb-6 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#EAF0E6] text-3xl font-semibold text-[#52734D]">
                    {firstLetter || 'U'}
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-bold text-[#292D26]">
                        {fullName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Mã sinh viên: {user.student_code || 'Chưa cập nhật'}
                    </p>
                </div>

                {!isEditing && (
                    <button
                        type="button"
                        onClick={onEdit}
                        className="flex items-center justify-center gap-2 rounded-lg border border-[#52734D] px-4 py-2.5 text-sm font-medium text-[#52734D] transition hover:bg-[#EAF0E6]"
                    >
                        <Pencil size={16} />
                        Chỉnh sửa
                    </button>
                )}
            </div>

            {/* Basic information */}
            <div className="mt-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#292D26]">
                    <UserRound size={18} className="text-[#52734D]" />
                    Thông tin cá nhân
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {renderField(
                        'Họ và tên',
                        user.full_name,
                        UserRound,
                        'full_name',
                        false
                    )}

                    {renderField(
                        'Mã sinh viên',
                        user.student_code,
                        GraduationCap,
                        'student_code',
                        false
                    )}

                    {renderField(
                        'Email',
                        user.email,
                        Mail,
                        'email',
                        false
                    )}

                    {renderField(
                        'Số điện thoại',
                        formData.phone,
                        Phone,
                        'phone'
                    )}

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#55594F]">
                            Ngành học
                        </label>

                        <input
                            type="text"
                            value={formData.major}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onChange('major', event.target.value)
                            }
                            className={inputClass}
                            placeholder="Nhập ngành học"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#55594F]">
                            Năm học
                        </label>

                        <select
                            value={formData.year_of_study}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onChange('year_of_study', event.target.value)
                            }
                            className={inputClass}
                        >
                            <option value="">Chọn năm học</option>
                            {[1, 2, 3, 4, 5, 6].map((year) => (
                                <option key={year} value={year}>
                                    Năm {year}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Introduction and group goal */}
            <div className="mt-7 border-t border-[#EEEEEA] pt-6">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#292D26]">
                    <FileText size={18} className="text-[#52734D]" />
                    Giới thiệu và mục tiêu
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#55594F]">
                            Giới thiệu bản thân
                        </label>

                        <textarea
                            rows={3}
                            value={formData.bio}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onChange('bio', event.target.value)
                            }
                            placeholder="Giới thiệu ngắn về bản thân..."
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#55594F]">
                            Mục tiêu tìm nhóm
                        </label>

                        <textarea
                            rows={3}
                            value={formData.group_goal}
                            disabled={!isEditing}
                            onChange={(event) =>
                                onChange('group_goal', event.target.value)
                            }
                            placeholder="Bạn mong muốn tham gia nhóm như thế nào?"
                            className={inputClass}
                        />
                    </div>
                </div>
            </div>

            {/* Interests and skills */}
            <div className="mt-7 border-t border-[#EEEEEA] pt-6">
                <h3 className="mb-5 flex items-center gap-2 font-semibold text-[#292D26]">
                    <BookOpen size={18} className="text-[#52734D]" />
                    Lĩnh vực quan tâm và kỹ năng
                </h3>

                <div className="space-y-6">
                    <InterestSelector
                        label="Lĩnh vực quan tâm"
                        values={formData.interests}
                        onChange={(values) =>
                            onChange('interests', values)
                        }
                        placeholder="Ví dụ: AI, Web Development..."
                        disabled={!isEditing}
                    />

                    <InterestSelector
                        label="Kỹ năng"
                        values={formData.skills}
                        onChange={(values) =>
                            onChange('skills', values)
                        }
                        placeholder="Ví dụ: Python, React, SQL..."
                        disabled={!isEditing}
                    />
                </div>
            </div>

            {/* Edit actions */}
            {isEditing && (
                <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#EEEEEA] pt-5">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isSaving}
                        className="flex items-center gap-2 rounded-lg border border-[#E2E1DC] px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        <X size={16} />
                        Hủy
                    </button>

                    <button
                        type="button"
                        onClick={onSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 rounded-lg bg-[#52734D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#425F3E] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Save size={16} />
                        {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProfileForm