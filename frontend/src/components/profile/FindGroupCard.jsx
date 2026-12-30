import { useNavigate } from 'react-router-dom'
import { Search, Users, UserSearch } from 'lucide-react'

function FindGroupCard({
    lookingForGroup,
    isUpdating,
    onToggle,
}) {
    const navigate = useNavigate()

    return (
        <div className="rounded-2xl border border-[#E2E1DC] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
                <UserSearch size={20} className="text-[#52734D]" />
                <h2 className="font-semibold text-[#292D26]">
                    Chế độ tìm nhóm
                </h2>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
                Bật chế độ này để các thành viên khác có thể tìm thấy
                hồ sơ của bạn khi tìm kiếm thành viên.
            </p>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-[#F7F7F4] p-4">
                <div>
                    <p className="text-sm font-medium text-[#292D26]">
                        {lookingForGroup ? 'Đang tìm nhóm' : 'Chưa tìm nhóm'}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        {lookingForGroup
                            ? 'Hồ sơ đang hiển thị với người khác.'
                            : 'Hồ sơ chưa hiển thị trong tìm kiếm.'}
                    </p>
                </div>

                <button
                    type="button"
                    role="switch"
                    aria-label="Bật hoặc tắt chế độ tìm nhóm"
                    aria-checked={Boolean(lookingForGroup)}
                    disabled={isUpdating}
                    onClick={() => onToggle(!lookingForGroup)}
                    className={`relative flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#52734D] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${lookingForGroup
                            ? 'bg-[#52734D]'
                            : 'bg-gray-300'
                        }`}
                >
                    <span
                        className={`h-6 w-6 rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${lookingForGroup
                                ? 'translate-x-6'
                                : 'translate-x-0'
                            }`}
                    />
                </button>
            </div>

            <button
                type="button"
                onClick={() => navigate('/explore-groups')}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#52734D] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#425F3E]"
            >
                <Search size={17} />
                Tìm nhóm ngay
            </button>

            {isUpdating && (
                <p className="mt-3 text-center text-xs text-gray-400">
                    Đang cập nhật...
                </p>
            )}
        </div>
    )
}

export default FindGroupCard