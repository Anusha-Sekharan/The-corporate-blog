import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

      <div className="z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight pb-4">
          The Corporate Blog
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
          A production-grade, SEO-first, serverless publishing platform built to scale to 1M+ Daily Active Users.
        </p>
        
        <div className="mt-12 flex gap-4 justify-center">
          <Link 
            href="/blog" 
            className="px-8 py-4 bg-white text-slate-900 rounded-full font-semibold text-lg transition-transform hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] duration-300"
          >
            Explore the Blog
          </Link>
          <Link 
            href="/admin" 
            className="px-8 py-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 text-white rounded-full font-semibold text-lg transition-all hover:bg-slate-700 hover:scale-105 duration-300"
          >
            CMS Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
