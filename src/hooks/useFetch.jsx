import React from 'react'
import { useState,useEffect } from 'react'

export default function useFetch({apiUrl}) {
    const [data,setData] = useState([])
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState("")
  useEffect(() => {
    const moviesData = async () => {
        try {
            const response = await fetch(`${apiUrl}`)
            const data = await response.json()
            setData(data)
            setLoading(false)
        } catch (error) {
            setError("Error fetching data")
            setLoading(false)
        }
    }
    moviesData()
  },[apiUrl])
  return { data, loading, error }
}