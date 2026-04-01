import { instance } from "@/utils/axios"

export const search = (query) => {
    return instance.get(`/users?q=${query}`)
}