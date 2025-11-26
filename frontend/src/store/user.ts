import { create } from 'zustand'
import type { UserTypes } from '../types'
import axios from 'axios'

interface UserStore {
    user: UserTypes | null,
    isAuthenticated: boolean,
    loading: boolean,
    token: string | null,
    error: string | null,
    message: string | null;
    login: (email: string, password: string) => Promise<{ success: boolean, message: string }>,
    register: (email: string, password: string, name: string) => Promise<{ success: boolean, message: string }>,
    checkAuth: () => void,
    logout: () => void,
    profile: () => void
}

const BASE_URL = import.meta.env.VITE_BASE_URL

export const userAuthStore = create<UserStore>((set) => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    token: null,
    error: null,
    message: null,
    login: async (email: string, password: string) => {
        try {
            set({ loading: true })
            const response = await axios.post(`${BASE_URL}/api/user/login`, { email, password })

            if (response.status !== 200) {
                set({ error: response.data.message, loading: false, message: response.data.message })
                return {
                    message: response.data.message,
                    success: false
                }
            }
            localStorage.setItem("website_token", response.data.token)
            set({ loading: false, user: response.data.user, token: response.data.token, isAuthenticated: true, message: response.data.message })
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
    checkAuth: async () => {
        try {
            set({ loading: true })
            const response = await axios.get(`${BASE_URL}/api/user/check`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 200) {
                return set({ error: response.data.message, loading: false, message: response.data.message })
            }
            set({ loading: false, user: response.data.user, token: response.data.token, isAuthenticated: true })
        } catch (error: any) {
        }
    },
    register: async (email: string, password: string, name: string) => {
        try {
            set({ loading: true })
            const response = await axios.post(`${BASE_URL}/api/user/register`, { email, password, name })

            if (response.status !== 201) {
                set({ error: response.data.message, loading: false, message: response.data.message })
                return {
                    message: response.data.message,
                    success: false
                }
            }
            localStorage.setItem("website_token", response.data.token)
            set({ loading: false, user: response.data.user, token: response.data.token, isAuthenticated: true, message: response.data.message })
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
    logout: () => {
        localStorage.removeItem("website_token")
        set({ user: null, token: null, isAuthenticated: false })
    },
    profile: async () => {
        try {
            set({ loading: true })
            const response = await axios.get(`${BASE_URL}/api/user/profile`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("website_token")}`
                }
            })
            if (response.status !== 200) {
                return set({ error: response.data.message, loading: false, message: response.data.message })
            }

            set({ loading: false, user: response.data.user, isAuthenticated: true })
        } catch (error: any) {

        }
    }
}))