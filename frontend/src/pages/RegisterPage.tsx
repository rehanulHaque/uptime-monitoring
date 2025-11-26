import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { userAuthStore } from "../store/user";
import { registerSchema } from "../types/schemas";
import toast from "react-hot-toast";


export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema)
  });
  const { register: registerUser, isAuthenticated } = userAuthStore()

  const navigate = useNavigate()
  useEffect(() => {
    if (isAuthenticated) navigate('/home')
  }, [isAuthenticated])

  const onSubmit = async (data: { email: string, password: string, name: string }) => {
    const {success, message} = await registerUser(data.email, data.password, data.name)
    if (success) {
      navigate('/home')
      toast.success(message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-slate-50 to-white font-sans p-6">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8" aria-labelledby="register-heading">
        <header className="mb-6">
          <h1 id="register-heading" className="text-2xl font-semibold text-slate-900">Create an account</h1>
          <p className="mt-1 text-sm text-slate-500">Start using Open Notes — it only takes a minute</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate aria-describedby="form-errors">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name</label>
            <input
              id="name"
              type="text"
              placeholder="john doe"
              {...register("name", {required: true})}
              className={`block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 transition`}
              aria-invalid={errors.name ? 'true' : 'false'}
            />
            {errors.name && (
              <div role="alert" className="mt-2 text-xs text-red-600">{(errors.name as any).message ?? 'Email is required'}</div>
            )}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              {...register("email")}
              className={`block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 transition`}
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && (
              <div role="alert" className="mt-2 text-xs text-red-600">{(errors.email as any).message ?? 'Email is required'}</div>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">Password</label>
            <input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              {...register("password")}
              className={`block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300 transition`}
              aria-invalid={errors.password ? 'true' : 'false'}
            />
            {errors.password && (
              <div role="alert" className="mt-2 text-xs text-red-600">{(errors.password as any).message ?? 'Password is required'}</div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 inline-flex items-center justify-center rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 disabled:opacity-60 transition"
          >
            {isSubmitting ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <div className="my-4">
          <button disabled={true} type="button" className="disabled:opacity-60 disabled:cursor-not-allowed w-full flex items-center justify-center gap-3 border border-slate-200 rounded-lg py-2 bg-white hover:shadow-sm transition" aria-label="Sign up with Google">
            <svg width="18" height="18" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M44.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.9c-0.5 2.7-2 4.9-4.3 6.4v5.3h6.9c4-3.7 6.3-9.1 6.3-15.7z" fill="#4285F4" />
              <path d="M24 44c5.9 0 10.8-2 14.4-5.5l-6.9-5.3c-1.9 1.3-4.2 2.1-7.5 2.1-5.8 0-10.7-3.9-12.5-9.4H4.4v5.9C7.9 39.8 15.2 44 24 44z" fill="#34A853" />
              <path d="M11.5 27.9c-0.4-1.3-0.6-2.6-0.6-4s0.2-2.7 0.6-4V14h-7.1C3 17.4 2 20.6 2 24s1 6.6 2.4 10l7.1-6.1z" fill="#FBBC05" />
              <path d="M24 12.1c3.6 0 6.8 1.2 9.3 3.5l7-7C35 4 29.9 2 24 2 15.2 2 7.9 6.2 4.4 14l7.1 5.9C13.3 16 18.2 12.1 24 12.1z" fill="#EA4335" />
            </svg>
            <span className="text-sm text-slate-700">Continue with Google</span>
          </button>
        </div>

        <p className="text-center mt-2 text-sm text-slate-500">Already have an account? <Link to="/login" className="text-sky-500 hover:underline">Sign in</Link></p>
      </main>
    </div>
  );
}