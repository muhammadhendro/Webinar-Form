import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'

// Opt out of caching for this page to always show the latest data
export const dynamic = 'force-dynamic'

export default async function RegistrantsPage() {
    const supabase = await createClient()
    const { data: registrants, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-red-500">
                Error loading registrants: {error.message}
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-6 lg:p-12">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Webinar Registrants</h1>
                        <p className="text-gray-400">Total registered: {registrants?.length || 0}</p>
                    </div>
                    <Link
                        href="/"
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
                    >
                        &larr; Back to Home
                    </Link>
                </div>

                <div className="bg-[#0f0f12] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Name</th>
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Email</th>
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Company</th>
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Position</th>
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Phone</th>
                                    <th className="p-4 py-5 font-semibold text-gray-300 text-sm tracking-wider uppercase">Registered At</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {registrants?.map((reg) => (
                                    <tr key={reg.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="p-4 font-medium text-white">{reg.name}</td>
                                        <td className="p-4 text-gray-400">{reg.email}</td>
                                        <td className="p-4 text-gray-400">{reg.company || '-'}</td>
                                        <td className="p-4 text-gray-400">{reg.position || '-'}</td>
                                        <td className="p-4 text-gray-400">{reg.phone || '-'}</td>
                                        <td className="p-4 text-gray-500 text-sm">
                                            {new Date(reg.created_at).toLocaleString('id-ID', {
                                                dateStyle: 'medium',
                                                timeStyle: 'short'
                                            })}
                                        </td>
                                    </tr>
                                ))}

                                {registrants?.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="p-12 text-center text-gray-500">
                                            No registrants yet. Be the first one!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
