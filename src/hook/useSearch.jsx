import { search } from "@/service/search"
import { useEffect, useState } from "react"

export const useSearch = (query) => {
    const [ data, setData ] = useState([])
    useEffect(() => {
        const searchApi = async () => {
            try {
                const result = await search(query)
                setData(result.data)
            } catch (error) {
                console.error(error)
            }
        }
        searchApi()
    },[query])

    return { data }
}