'use client'

import { registerUser } from '../actions'
import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import Link from 'next/link'

function SubmitButton() {
    const { pending } = useFormStatus()

    return (
        <button
            type="submit"
            disabled={pending}
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg
        ${pending ? 'bg-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:shadow-indigo-500/25'}`}
        >
            {pending ? 'Registering...' : 'Secure Your Spot Now'}
        </button>
    )
}

export default function RegisterPage() {
    const [message, setMessage] = useState<{ success?: boolean; text?: string } | null>(null)

    async function clientAction(formData: FormData) {
        setMessage(null)
        const result = await registerUser(formData)

        if (result.error) {
            setMessage({ success: false, text: result.error })
        } else {
            setMessage({ success: true, text: "You're in! Access details have been sent to your email." })
            const form = document.querySelector('form') as HTMLFormElement;
            form?.reset();
        }
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-700/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-lg relative z-10">
                <div className="mb-8 text-center">
                    <Link href="/" className="inline-block mb-8 text-sm font-medium text-gray-400 hover:text-white transition-colors">
                        &larr; Back to Home
                    </Link>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
                        Join the Experience
                    </h1>
                    <p className="text-gray-400">
                        Secure your spot for the most anticipated web development event of the year.
                    </p>
                </div>

                <div className="bg-[#0f0f12] border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
                    <form action={clientAction} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                            <input
                                required
                                type="text"
                                id="name"
                                name="name"
                                placeholder="John Doe"
                                pattern="^[a-zA-Z\s\-\']+$"
                                title="Only letters, spaces, hyphens, and apostrophes are allowed."
                                className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="company" className="text-sm font-medium text-gray-300 ml-1">Nama Perusahaan</label>
                            <input
                                required
                                type="text"
                                id="company"
                                name="company"
                                placeholder="PT. Inovasi Teknologi"
                                className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                            <input
                                required
                                type="email"
                                id="email"
                                name="email"
                                placeholder="john@example.com"
                                className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium text-gray-300 ml-1">Phone</label>
                            <input
                                required
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="+62 812 3456 7890"
                                defaultValue="+62"
                                pattern="^.{10,}$"
                                title="Please enter a valid phone number (min 10 characters)"
                                className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="position" className="text-sm font-medium text-gray-300 ml-1">Jabatan</label>
                            <input
                                required
                                type="text"
                                id="position"
                                name="position"
                                placeholder="Software Engineer"
                                className="w-full bg-[#1a1a1e] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
                            />
                        </div>

                        <SubmitButton />

                        {message && (
                            <div className={`p-4 rounded-xl text-sm font-medium border ${message.success ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'} animate-fade-in`}>
                                {message.text}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}
