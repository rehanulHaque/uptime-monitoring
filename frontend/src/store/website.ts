import { create } from 'zustand'
import type { WebsiteStatus, WebsiteType } from '../types'
import axios from 'axios'

interface AppStore {
    websites: WebsiteType[] | [],
    loading: boolean,
    error: string | null,
    message: string | null,
    data: WebsiteStatus | null
    listWebsites: () => void,
    createWebsite: (name: string, url: string) => Promise<{ success: boolean, message: string }>
    siteStatus: (id: string) => Promise<{ success: boolean, message: string }>
    editWebsite: (id: string, name: string, url: string) => Promise<{ success: boolean, message: string }>
    deleteWebsite: (id: string) => Promise<{ success: boolean, message: string }>
}

const BASE_URL = import.meta.env.VITE_BASE_URL

export const userAppStore = create<AppStore>((set) => ({
    websites: [],
    loading: false,
    error: null,
    message: null,
    data: null,
    listWebsites: async () => {
        try {
            set({ loading: true })
            const token = localStorage.getItem("website_token")
            const response = await axios.get(`${BASE_URL}/api/website/`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (response.status !== 200) {
                set({ error: response.data.message, loading: false, message: response.data.message })
                return {
                    message: response.data.message,
                    success: false
                }
            }
            set({ loading: false, websites: response.data.websites, message: response.data.message })
            return {
                message: response.data.message,
                success: true
            }
        } catch (error: any) {
            return {
                message: error.message,
                success: false
            }
        }
    },
    createWebsite: async (name: string, url: string) => {
        try {
            set({ loading: true })
            const response = await axios.post(`${BASE_URL}/api/website`, {
                name,
                url
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 201) {
                set({ error: response.data.message, loading: false, message: response.data.message })
                return {
                    success: false,
                    message: response.data.message
                }
            }
            set({ loading: false, message: response.data.message })
            return {
                success: true,
                message: response.data.message
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message
            }
        }
    },
    siteStatus: async (id: string) => {
        try {
            set({ loading: true })
            const response = await axios.get(`${BASE_URL}/api/website/status/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 200) {
                set({ error: response.data.message, loading: false, message: response.data.message })
                return {
                    success: false,
                    message: response.data.message
                }
            }
            set({ loading: false, message: response.data.message, data: response.data.websites })
            return {
                success: true,
                message: response.data.message
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message
            }
        }
    },
    deleteWebsite: async (id: string) => {
        try {
            const response = await axios.delete(`${BASE_URL}/api/website/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 200) {
                return {
                    success: false,
                    message: response.data.message
                }
            }
            return {
                success: true,
                message: response.data.message
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message
            }
        }
    },
    editWebsite: async (id: string, name: string, url: string) => {
        try {
            const response = await axios.put(`${BASE_URL}/api/website/${id}`, {
                name,
                url
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 200) {
                return {
                    success: false,
                    message: response.data.message
                }
            }
            return {
                success: true,
                message: response.data.message
            }
        } catch (error: any) {
            return {
                success: false,
                message: error.message
            }
        }
    }
}))