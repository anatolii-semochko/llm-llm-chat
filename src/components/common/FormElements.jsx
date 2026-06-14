import React from "react";

export const InputForm = ({
    type = 'text',
    label,
    value,
    onChange,
    placeholder = '',
    rows = 5,
    disabled = false,
    required = false
}) => {
    return (
        <div className="mb-3">
            <label className="form-label small">{label}</label>
            {type === 'textarea' ? (
                <textarea
                    className="form-control form-control-sm"
                    rows={rows}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                />
            ) : (
                <input
                    type={type}
                    className="form-control form-control-sm"
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                />
            )}
        </div>
    )
}
