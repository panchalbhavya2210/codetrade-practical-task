import { useEffect, useState } from 'react'

function useDebounce(value, delay) {
    const [debounceValue, setDebounceValue] = useState(value);
    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            setDebounceValue(value)
        }, delay)

        return () => clearTimeout(debounceTimer)
    }, [value, delay])
    return debounceValue
}

export default useDebounce