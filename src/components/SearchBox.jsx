import React from 'react'

export default function SearchBox(
    { placeHolder = "Search Employee", inputType = "text", inputValue, onChange }
) {
    return (
        <input
            type={inputType}
            placeholder={placeHolder}
            value={inputValue}
            onChange={e => onChange(e.target.value)}
        />
    )
}
