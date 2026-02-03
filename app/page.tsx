import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -left-10 -top-10 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />
        <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mb-8 inline-flex items-center rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 text-sm text-slate-300 backdrop-blur-xl">
          <span className="mr-2 flex h-2 w-2 rounded-full bg-indigo-500"></span>
          New: AI-Powered Insights
        </div>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Master Your Finances
        </h1>
        <p className="mb-10 text-xl text-slate-400 sm:text-2xl max-w-2xl mx-auto leading-relaxed">
          Effortlessly track expenses, manage budgets, and gain insights into your spending habits with our professional tool.
        </p>

        <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 justify-center">
          <Link href="/login">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto text-lg px-8 h-12 shadow-lg shadow-indigo-500/20">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="outline" size="lg" className="border-slate-700 text-slate-300 hover:bg-slate-800 w-full sm:w-auto text-lg px-8 h-12">
              Create Account
            </Button>
          </Link>
        </div>

        <div className="mt-20 border-t border-slate-800 pt-8">
          <p className="text-sm text-slate-500">Trusted by over 10,000+ users worldwide</p>
        </div>
      </div>
    </div>
  );
}
