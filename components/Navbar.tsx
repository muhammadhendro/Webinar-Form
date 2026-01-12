'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { logout } from '@/app/login/actions'

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Speakers', path: '/#speakers' },
    { name: 'Schedule', path: '/#schedule' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [user, setUser] = useState<any>(null)
    const pathname = usePathname()
    const supabase = createClient()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobileMenuOpen])

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        getUser()
    }, [supabase.auth])

    const handleLogout = async () => {
        setUser(null)
        setIsMobileMenuOpen(false)
        await logout()
    }

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 
                ${isMobileMenuOpen
                    ? 'bg-transparent'
                    : scrolled
                        ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4'
                        : 'bg-transparent py-6'
                }
                ${isMobileMenuOpen ? (scrolled ? 'py-4' : 'py-6') : ''}
            `}
        >
            <div className="container mx-auto px-6">
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400 z-50 relative">
                        NextWebinar
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.path}
                                className={`text-sm font-medium transition-colors hover:text-indigo-400 ${pathname === item.path ? 'text-indigo-400' : 'text-gray-300'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {user ? (
                            <>
                                <Link
                                    href="/registrants"
                                    className={`text-sm font-medium transition-colors hover:text-indigo-400 ${pathname === '/registrants' ? 'text-indigo-400' : 'text-gray-300'
                                        }`}
                                >
                                    Registrants
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-medium text-gray-300 hover:text-red-400 transition-colors"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : null}

                        <Link
                            href="/register"
                            className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/10 transition-all"
                        >
                            Get Tickets
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-white p-2 z-50 relative"
                    >
                        <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                        <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>

                    {/* Mobile Menu Overlay */}
                    <div
                        className={`fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                            }`}
                    >
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-2xl font-bold ${pathname === item.path ? 'text-indigo-400' : 'text-white'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <Link
                            href="/register"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="px-8 py-3 rounded-full text-lg font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 transition-all"
                        >
                            Get Tickets
                        </Link>

                        {user ? (
                            <>
                                <Link
                                    href="/registrants"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`text-2xl font-bold ${pathname === '/registrants' ? 'text-indigo-400' : 'text-white'
                                        }`}
                                >
                                    Registrants
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-2xl font-bold text-red-400"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : null}
                    </div>
                </nav>
            </div>
        </header>
    )
}
