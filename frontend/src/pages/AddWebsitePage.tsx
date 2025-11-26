import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAuthStore } from '../store/user'
import { useForm } from 'react-hook-form'
import { websiteSchema } from '../types/schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import type z from 'zod'
import { userAppStore } from '../store/website'
import toast from 'react-hot-toast'

export default function AddWebsitePage() {
  const { isAuthenticated, loading } = userAuthStore()
  const { createWebsite } = userAppStore()

  const navigate = useNavigate()
  useEffect(() => {
    if (!isAuthenticated && !loading) navigate('/login')
  }, [])


  const { register,
    handleSubmit,
    formState: { errors, isSubmitting }, } = useForm({
      resolver: zodResolver(websiteSchema),
    })
  const onSubmit = async (data: z.infer<typeof websiteSchema>) => {
    const {success, message } = await createWebsite(data.name, data.url)
    if(success){
      navigate('/home')
      toast.success(message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Add Website
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-1">Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Enter website name"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 mb-1">URL</label>
            <input
              type="url"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="https://example.com"
              {...register("url", {
                required: "URL is required",
                pattern: {
                  value: /^(https?:\/\/)?([\w\d-]+)\.([\w]{2,})(.*)$/,
                  message: "Enter a valid URL"
                }
              })}
            />
            {errors.url && (
              <p className="text-red-500 text-sm mt-1">{errors.url.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
          >
            {isSubmitting ? "Adding..." : "Add"}
          </button>
        </form>
      </div>
    </div>
  )
}