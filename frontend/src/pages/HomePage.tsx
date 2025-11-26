import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";
import { userAuthStore } from '../store/user'
import { userAppStore } from '../store/website'
import { formatDistanceToNow } from "date-fns";
import { Plus, Search } from 'lucide-react'

export default function HomePage() {
  const { isAuthenticated, loading, } = userAuthStore()

  const { listWebsites, websites } = userAppStore()

  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    if (!q) return websites
    const term = q.toLowerCase()
    return websites.filter(w => (w.name || '').toLowerCase().includes(term) || (w.url || '').toLowerCase().includes(term))
  }, [q, websites])

  const navigate = useNavigate()
  useEffect(() => {
    listWebsites()
    if (!isAuthenticated && !loading) navigate('/login')
  }, [])
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Your Websites</h1>
            <p className="text-sm text-gray-500 mt-1">Monitor response times and uptime for your sites</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sites" className="pl-9 pr-4 py-2 border rounded-lg shadow-sm w-56 focus:outline-none focus:ring-2 focus:ring-sky-500" />
            </div>
            <Link to="/add-website" className="inline-flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition">
              <Plus size={16} />
              <span className="hidden sm:inline">Add Website</span>
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1,2,3].map(i => (
              <div key={i} className="animate-pulse bg-white rounded-2xl p-6 shadow" />
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            {/* Card grid for small screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 md:hidden">
              {filtered.map(site => (
                <Link to={`/site/${site.id}`} key={site.id} className="block bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">{site.name}</div>
                    <div className={`text-xs font-semibold px-2 py-1 rounded-full ${site.status === 'UP' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{site.status || '—'}</div>
                  </div>
                  <div className="mt-3 text-sm text-gray-600 truncate">{site.url}</div>
                  <div className="mt-4 text-sm text-gray-500">{site.responseTime ? `${site.responseTime}ms` : '—'} • {site.lastChecked ? formatDistanceToNow(new Date(site.lastChecked), { addSuffix: true }) : '—'}</div>
                </Link>
              ))}
            </div>

            {/* Table for medium+ screens */}
            <div className="hidden md:block bg-white rounded-2xl shadow overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-sky-600 text-white">
                  <tr>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">URL</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Response</th>
                    <th className="py-3 px-4">Last Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(site => (
                    <tr key={site.id} className="border-b hover:bg-gray-50 transition">
                      <td className="py-3 px-4 font-medium text-gray-800"><Link to={`/site/${site.id}`}>{site.name}</Link></td>
                      <td className="py-3 px-4 text-sky-600 underline"><a href={site.url} target="_blank" rel="noreferrer">{site.url}</a></td>
                      <td className="py-3 px-4"><span className={`px-3 py-1 rounded-xl text-sm font-semibold ${site.status === 'UP' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{site.status || '—'}</span></td>
                      <td className="py-3 px-4 text-gray-700">{site.responseTime ? `${site.responseTime}ms` : '—'}</td>
                      <td className="py-3 px-4 text-gray-500">{site.lastChecked ? formatDistanceToNow(new Date(site.lastChecked), { addSuffix: true }) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
