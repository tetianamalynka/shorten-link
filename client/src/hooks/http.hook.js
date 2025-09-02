import {useState, useCallback} from 'react'

export const useHttp = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const request = useCallback(async (url, method = 'GET', body = null, headers = {}) => {
        setLoading(true)
        
        try{
            // перед fetch:
            if (body && typeof body === 'object') {        // new
                headers = { 'Content-Type': 'application/json', ...headers } // new
                body = JSON.stringify(body)                  // new
            }
            const response = await fetch(url, { method, body, headers })

            //const response = await fetch(url, { method, body, headers })
            const data = await response.json()

            if (!response.ok){
                throw new Error (data.message || 'Щось пішло не так.')
            }

            setLoading(false)

            return data
        } catch (e) {
            setLoading(false)

            setError (e.message)

            throw e
        }
    }, [])

    //const clearError = () => setError(null)
    const clearError = useCallback ( () => setError(null), [])

    return { loading , request, error, clearError }
}