'use client'

import { login } from './actions'
import { useFormStatus } from 'react-dom'
import { useState } from 'react'

function LoginButton() {
    const { pending } = useFormStatus()

    return (
        <button
            type="submit"
            disabled={pending}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg
        ${pending ? 'bg-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500'}`}
        >
            {pending ? 'Signing In...' : 'Sign In'}
        </button>
    )
}

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null)

    async function clientAction(formData: FormData) {
        setError(null)
        const result = await login(formData)
        if (result?.error) {
            setError(result.error)
        }
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6 bg-[grid-pattern] relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="w-full max-w-md bg-[#0f0f12] border border-white/10 rounded-2xl p-8 shadow-2xl relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Welcome Back</h1>
                    <p className="text-gray-400 mt-2">Sign in to access the dashboard</p>
                </div>

                <form action={clientAction} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="admin@example.com"
                            className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium text-gray-300 ml-1">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            placeholder="••••••••"
                            className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center font-medium">
                            {error}
                        </div>
                    )}

                    <LoginButton />
                </form>
            </div>
        </div>
    )
}
