import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-indigo-500/30 relative">
      {/* Background Gradients - Fixed Position to prevent scroll issues */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-700/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 text-center z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="inline-block px-4 py-2 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-indigo-300 animate-fade-in-up">
            📅 July 15-17, 2026 • Live Online
          </div>
          <h1 className="text-5xl lg:text-8xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/60 mb-8 max-w-5xl mx-auto">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Web Engineering</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Join 10,000+ developers for 3 days of deep dives into Next.js, AI Agents, and Scalable Architecture.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-lg font-bold shadow-lg shadow-indigo-500/25 transition-all transform hover:scale-105"
            >
              Get Tickets Now
            </Link>
            <Link
              href="#schedule"
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-lg font-medium backdrop-blur-sm transition-all"
            >
              View Schedule
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <p className="text-sm text-gray-500">Trusted by engineering teams at</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale mix-blend-screen">
              <span className="text-xl font-bold">ACME Corp</span>
              <span className="text-xl font-bold">Stark Ind</span>
              <span className="text-xl font-bold">Wayne Ent</span>
              <span className="text-xl font-bold">Cyberdyne</span>
            </div>
          </div>
        </div>
      </section>

      {/* Speakers Section (Placeholder) */}
      <section id="speakers" className="py-16 bg-[#0f0f12] relative z-10 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">World-Class Speakers</h2>
            <p className="text-gray-400">Learn from the people executing at scale.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative bg-[#1a1a1e] rounded-2xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all">
                <div className="w-24 h-24 rounded-full bg-gray-800 mb-6 mx-auto overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <div className={`w-full h-full bg-gradient-to-br from-indigo-500/${i * 20} to-purple-500/${i * 20}`} />
                </div>
                <h3 className="text-xl font-bold text-center mb-1">Speaker Name {i}</h3>
                <p className="text-sm text-center text-indigo-400 mb-3">Principal Engineer</p>
                <p className="text-sm text-gray-500 text-center">
                  Building the next generation of web tools and frameworks.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="pt-16 pb-8 relative z-10 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Event Schedule</h2>
            <p className="text-gray-400">Three days of intense learning and networking.</p>
          </div>

          <div className="space-y-8">
            {[
              { day: 'Day 1', date: 'July 15', title: 'Foundations & Architecture', events: ['Keynote: The State of Web', 'Server Components Deep Dive', 'Networking Mixer'] },
              { day: 'Day 2', date: 'July 16', title: 'AI & Interactivity', events: ['Building Agents with Next.js', 'Animation Masterclass', 'Hackathon Kickoff'] },
              { day: 'Day 3', date: 'July 17', title: 'Scale & Performance', events: ['Edge Computing Patterns', 'Database Optimization', 'Closing Ceremony'] }
            ].map((schedule, idx) => (
              <div key={idx} className="bg-[#0f0f12] border border-white/10 rounded-2xl p-8 hover:border-indigo-500/30 transition-all group">
                <div className="flex flex-col md:flex-row gap-6 md:items-start">
                  <div className="md:w-32 flex-shrink-0">
                    <div className="text-indigo-400 font-bold text-xl">{schedule.day}</div>
                    <div className="text-gray-500">{schedule.date}</div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-indigo-300 transition-colors">{schedule.title}</h3>
                    <div className="space-y-3">
                      {schedule.events.map((event, eventIdx) => (
                        <div key={eventIdx} className="flex items-center gap-3 text-gray-400">
                          <div className="w-2 h-2 rounded-full bg-indigo-500" />
                          <span>{event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full pb-8 pt-0 text-center text-gray-600 text-sm bg-[#0a0a0a] relative z-10">
        <div className="max-w-5xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} NextWebinar. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
