import { useState } from 'react'
import { Plus, X } from 'lucide-react'

function InterestSelector({
    label,
    values = [],
    onChange,
    placeholder = 'Nhập nội dung...',
    disabled = false,
}) {
    const [inputValue, setInputValue] = useState('')

    const handleAdd = () => {
        const value = inputValue.trim()

        if (!value) return

        const exists = values.some(
            (item) => item.toLowerCase() === value.toLowerCase()
        )

        if (exists) {
            setInputValue('')
            return
        }

        onChange([...values, value])
        setInputValue('')
    }

    const handleRemove = (valueToRemove) => {
        onChange(values.filter((item) => item !== valueToRemove))
    }

    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault()
            handleAdd()
        }
    }

    return (
        <div>
            <label className="mb-2 block text-sm font-medium text-[#292D26]">
                {label}
            </label>

            <div className="flex flex-wrap gap-2">
                {values.map((value) => (
                    <span
                        key={value}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EAF0E6] px-3 py-1.5 text-sm text-[#52734D]"
                    >
                        {value}

                        {!disabled && (
                            <button
                                type="button"
                                onClick={() => handleRemove(value)}
                                className="rounded-full hover:text-red-600"
                                aria-label={`Xóa ${value}`}
                            >
                                <X size={14} />
                            </button>
                        )}
                    </span>
                ))}
            </div>

            {!disabled && (
                <div className="mt-3 flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(event) =>
                            setInputValue(event.target.value)
                        }
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        className="min-w-0 flex-1 rounded-lg border border-[#E2E1DC] px-3 py-2 text-sm outline-none focus:border-[#78936F]"
                    />

                    <button
                        type="button"
                        onClick={handleAdd}
                        className="flex items-center gap-1 rounded-lg bg-[#52734D] px-3 py-2 text-sm text-white hover:bg-[#425F3E]"
                    >
                        <Plus size={16} />
                        Thêm
                    </button>
                </div>
            )}
        </div>
    )
}

export default InterestSelector