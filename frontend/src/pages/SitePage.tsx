import { userAppStore } from "../store/website"
import { userAuthStore } from "../store/user"
import toast from "react-hot-toast"
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios"
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { websiteSchema } from '../types/schemas'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { formatDistanceToNow } from "date-fns";
import type { WebsiteType, WebsiteStatus } from "../types"
import { ArrowLeft, RefreshCw, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

export default function SitePage() {
  const id  = useParams().id as string
  const { isAuthenticated, loading, } = userAuthStore()
  const { listWebsites, data, siteStatus, deleteWebsite, editWebsite } = userAppStore()
  const navigate = useNavigate()

  useEffect(() => {
    listWebsites()
    if (!isAuthenticated && !loading) navigate('/login')
  }, [])

  const getSite = async() => {
    const {success, message} = await siteStatus(id)
    if(!success) return toast.error(message)
  }

  useEffect(() => { getSite() }, [id])

  const lastCheckedAt = (data && data.details && data.details.length > 0)
    ? data.details[data.details.length - 1].checkedAt
    : undefined

  // website metadata (GET /api/website/:id)
  const [websiteMeta, setWebsiteMeta] = useState<WebsiteType | null>(null)
  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const BASE_URL = import.meta.env.VITE_BASE_URL
        const token = localStorage.getItem('website_token')
        const res = await axios.get(`${BASE_URL}/api/website/${id}`, { headers: { Authorization: `Bearer ${token}` } })
        if (res.status === 200) setWebsiteMeta(res.data.websites || res.data.website || null)
      } catch (err: any) {
        // ignore — site may not exist
      }
    }
    fetchMeta()
  }, [id])

  const refresh = () => {
    getSite()
    toast.success('Refreshing site status')
  }

  // Edit / Delete modal state
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  // react-hook-form + zod for edit
  const { register, handleSubmit, reset, formState: { errors: editErrors, isSubmitting: isEditSubmitting } } = useForm({
    resolver: zodResolver(websiteSchema),
    defaultValues: {
      name: websiteMeta?.name || data?.name || '',
      url: websiteMeta?.url || data?.url || ''
    }
  })

  useEffect(() => {
    reset({ name: websiteMeta?.name || data?.name || '', url: websiteMeta?.url || data?.url || '' })
  }, [websiteMeta, data, reset])

  const onEditSubmit = async (values: any) => {
    console.log('Edit submit', { id, ...values })
    const {success, message} = await editWebsite(id, values.name, values.url)
    if(!success){
      return toast.error(message)
    }
    toast.success(message)
    setIsEditOpen(false)
  }

  // delete confirmation form (require typing DELETE)
  const { register: delRegister, handleSubmit: handleDeleteForm, formState: { errors: delErrors, isSubmitting: isDelSubmitting } } = useForm()
  const onDeleteFormSubmit = async (values: any) => {
    if (values.confirm !== 'DELETE') {
      toast.error('You must type DELETE to confirm')
      return
    }
    console.log('Delete confirmed for website:', id)
    const {success, message} = await deleteWebsite(id)
    if(!success){
      return toast.error(message)
    }
    toast.success(message)
    navigate('/home')
    setIsDeleteOpen(false)
  }

  if (!data) {
    return (
      <div className="min-h-screen p-10 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse bg-white rounded-2xl p-8 shadow">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="grid grid-cols-2 gap-6">
              <div className="h-24 bg-gray-200 rounded"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
            </div>
            <div className="h-64 bg-gray-200 rounded mt-6"></div>
          </div>
        </div>
        {/* Edit modal */}
        {isEditOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-4">Edit Website</h3>
              <form onSubmit={handleSubmit(onEditSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Name</label>
                  <input {...register('name')} className="w-full mt-1 p-2 border rounded" />
                  {editErrors?.name && <p className="text-red-600 text-sm mt-1">{(editErrors.name as any)?.message}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-600">URL</label>
                  <input {...register('url')} className="w-full mt-1 p-2 border rounded" />
                  {editErrors?.url && <p className="text-red-600 text-sm mt-1">{(editErrors.url as any)?.message}</p>}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 rounded-md">Cancel</button>
                  <button type="submit" disabled={isEditSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md">{isEditSubmitting ? 'Saving...' : 'Save'}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete modal */}
        {isDeleteOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm">
              <h3 className="text-lg font-semibold mb-4">Delete Website</h3>
              <p className="text-sm text-gray-600 mb-4">Are you sure you want to delete <span className="font-medium">{websiteMeta?.name || 'this website'}</span>? This action cannot be undone.</p>
              <form onSubmit={handleDeleteForm(onDeleteFormSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Type <span className="font-semibold">DELETE</span> to confirm</label>
                  <input {...delRegister('confirm')} className="w-full mt-1 p-2 border rounded" placeholder="Type DELETE to confirm" />
                  {delErrors?.confirm && <p className="text-red-600 text-sm mt-1">{(delErrors.confirm as any)?.message || 'Please type DELETE to confirm'}</p>}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setIsDeleteOpen(false)} className="px-4 py-2 rounded-md">Cancel</button>
                  <button type="submit" disabled={isDelSubmitting} className="px-4 py-2 bg-red-600 text-white rounded-md">{isDelSubmitting ? 'Deleting...' : 'Delete'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-lg bg-white shadow hover:shadow-md transition">
              <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{data?.name}</h1>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <ExternalLink size={14} />
                  <a href={data?.url} target="_blank" rel="noreferrer" className="hover:underline">{data?.url}</a>
                </span>
                <span>•</span>
                <span>Last checked {formatDistanceToNow(new Date(lastCheckedAt || Date.now()), { addSuffix: true })}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={refresh} className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition">
              <RefreshCw size={16} />
              <span className="text-sm">Refresh</span>
            </button>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-sm text-gray-500">Current Status</h2>
                <div className="mt-2 flex items-center gap-4">
                  <div className={`px-4 py-2 rounded-full font-semibold ${data?.currentStatus === 'UP' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {data?.currentStatus}
                  </div>
                  <div className="text-sm text-gray-500">Avg: <span className="font-medium text-gray-900">{data?.averageResponseTime}ms</span></div>
                </div>
              </div>
              <div className="text-right text-sm text-gray-500">
                <div>Checks: <span className="font-medium text-gray-900">{data?.details?.length || 0}</span></div>
                <div>Uptime: <span className="font-medium text-gray-900">{data?.uptimePercent ?? '—'}%</span></div>
              </div>
            </div>

            <div className="mt-6">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data?.details || []} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60A5FA" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#60A5FA" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="checkedAt" tickFormatter={(t: string) => new Date(t).toLocaleTimeString()} stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip labelFormatter={(l: string) => new Date(l).toLocaleString()} />
                  <Legend />
                  <Line type="monotone" dataKey="responseTime" stroke="#2563EB" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm text-gray-500">Quick Info</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">URL</div>
                    <div className="text-sm font-medium text-gray-900">{websiteMeta?.url || data?.url}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">Created</div>
                    <div className="text-sm font-medium text-gray-900">{websiteMeta?.createdAt ? new Date(websiteMeta.createdAt).toLocaleDateString() : '-'}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">Last Response</div>
                    <div className="text-sm font-medium text-gray-900">{(data as WebsiteStatus)?.details?.[0]?.responseTime ?? '-'}ms</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => setIsEditOpen(!isEditOpen)} className="px-4 py-2 bg-indigo-600 text-white rounded-md">Edit</button>
                <button onClick={() => setIsDeleteOpen(!isDeleteOpen)} className="px-4 py-2 bg-red-600 text-white rounded-md">Delete</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Status History</h2>

          {/* Small screen: cards */}
          <div className="space-y-3 md:hidden">
            {data?.details?.map((d: any) => (
              <div key={d.id} className="bg-gray-50 p-3 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm text-gray-700 font-medium">{formatDistanceToNow(new Date(d.checkedAt), { addSuffix: true })}</div>
                    <div className="text-sm text-gray-500 mt-1">{d.message || '-'}</div>
                  </div>
                  <div className="text-right">
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${d.status === "UP" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{d.status}</div>
                    <div className="text-sm text-gray-600 mt-2">{d.responseTime != null ? `${d.responseTime}ms` : '-'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Medium+ screens: table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-sm text-gray-500 border-b">
                  <th className="py-3 px-4">Checked</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Response</th>
                  <th className="py-3 px-4">Details</th>
                </tr>
              </thead>
              <tbody>
                {data?.details?.map((d: any) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition">
                    <td className="py-3 px-4 text-gray-700">{formatDistanceToNow(new Date(d.checkedAt), { addSuffix: true })}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${d.status === "UP" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{d.status}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{d.responseTime != null ? `${d.responseTime}ms` : '-'}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{d.message || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Edit modal (also available when data is present) */}
        {isEditOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-4">Edit Website</h3>
              <form onSubmit={handleSubmit(onEditSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Name</label>
                  <input {...register('name')} className="w-full mt-1 p-2 border rounded" />
                  {editErrors?.name && <p className="text-red-600 text-sm mt-1">{(editErrors.name as any)?.message}</p>}
                </div>
                <div>
                  <label className="text-sm text-gray-600">URL</label>
                  <input {...register('url')} className="w-full mt-1 p-2 border rounded" />
                  {editErrors?.url && <p className="text-red-600 text-sm mt-1">{(editErrors.url as any)?.message}</p>}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 rounded-md">Cancel</button>
                  <button type="submit" disabled={isEditSubmitting} className="px-4 py-2 bg-indigo-600 text-white rounded-md">{isEditSubmitting ? 'Saving...' : 'Save'}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete modal (also available when data is present) */}
        {isDeleteOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm">
              <h3 className="text-lg font-semibold mb-4">Delete Website</h3>
              <p className="text-sm text-gray-600 mb-4">Are you sure you want to delete <span className="font-medium">{websiteMeta?.name || 'this website'}</span>? This action cannot be undone.</p>
              <form onSubmit={handleDeleteForm(onDeleteFormSubmit)} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">Type <span className="font-semibold">DELETE</span> to confirm</label>
                  <input {...delRegister('confirm')} className="w-full mt-1 p-2 border rounded" placeholder="Type DELETE to confirm" />
                  {delErrors?.confirm && <p className="text-red-600 text-sm mt-1">{(delErrors.confirm as any)?.message || 'Please type DELETE to confirm'}</p>}
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setIsDeleteOpen(false)} className="px-4 py-2 rounded-md">Cancel</button>
                  <button type="submit" disabled={isDelSubmitting} className="px-4 py-2 bg-red-600 text-white rounded-md">{isDelSubmitting ? 'Deleting...' : 'Delete'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
