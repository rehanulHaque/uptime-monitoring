import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { userAuthStore } from "../store/user";

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, logout } = userAuthStore()

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const menu = document.getElementById('mobile-menu')
      const button = document.getElementById('menu-button')
      if (menu && button && !menu.contains(event.target as Node) && !button.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [open])

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50">
      <nav className="mx-auto px-4 sm:px-6 lg:px-8 shadow-md">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <Link to="/" className="flex items-center">
              <h1 className="font-bold text-2xl">
                UpTime <span className="text-sky-500">Luffy</span>
              </h1>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop Menu */}
            <ul className="md:flex items-center gap-1 hidden">
              <li>
                <Link
                  to="/home"
                  className="px-3 py-2 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-slate-50 transition"
                >
                  Home
                </Link>
              </li>
              {!isAuthenticated && (
                <li>
                  <Link
                    to="/login"
                    className="ml-2 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition font-medium"
                  >
                    Get Started
                  </Link>
                </li>
              )}
              {isAuthenticated && (
                <>
                  <li>
                    <Link
                      to="/add-website"
                      className="ml-2 px-3 py-2 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-slate-50 transition"
                    >
                      Add Website
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={logout}
                      className="px-3 py-2 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition"
                    >
                      Logout
                    </button>
                  </li>
                </>
              )}
            </ul>

            {/* Mobile Menu Button */}
            <button
              id="menu-button"
              onClick={() => setOpen(!open)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-50 transition"
              aria-label="Menu"
            >
              <div className="relative w-6 h-6">
                <span className={`absolute h-0.5 w-6 transform transition-all duration-300 ${open ? 'rotate-45 top-3 bg-sky-500' : 'rotate-0 top-1.5 bg-slate-600'}`} />
                <span className={`absolute h-0.5 w-6 transition-all duration-300 ${open ? 'opacity-0 bg-sky-500' : 'opacity-100 bg-slate-600'}`} style={{ top: '50%', transform: 'translateY(-50%)' }} />
                <span className={`absolute h-0.5 w-6 transform transition-all duration-300 ${open ? '-rotate-45 top-3 bg-sky-500' : 'rotate-0 top-4.5 bg-slate-600'}`} />
              </div>
            </button>

            {/* Mobile Menu Overlay */}
            <div
              className={`fixed inset-0 bg-black bg-opacity-25 transition-opacity duration-300 md:hidden ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              aria-hidden="true"
            />

            {/* Mobile Menu */}
            <div
              id="mobile-menu"
              className={`fixed right-0 top-16 h-[calc(100vh-4rem)] w-full max-w-sm bg-white shadow-xl md:hidden transform transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
              <ul className="p-4 space-y-2">
                <li>
                  <Link
                    to="/home"
                    onClick={() => setOpen(false)}
                    className="block w-full px-4 py-3 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-slate-50 transition text-lg"
                  >
                    Home
                  </Link>
                </li>
                {!isAuthenticated && (
                  <li>
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="block w-full px-4 py-3 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition font-medium text-lg text-center"
                    >
                      Get Started
                    </Link>
                  </li>
                )}
                {isAuthenticated && (
                  <>
                    <li>
                      <Link
                        to="/add-website"
                        onClick={() => setOpen(false)}
                        className="block w-full px-4 py-3 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-slate-50 transition text-lg"
                      >
                        Add Website
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          logout()
                          setOpen(false)
                        }}
                        className="w-full px-4 py-3 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition text-lg text-left"
                      >
                        Logout
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}