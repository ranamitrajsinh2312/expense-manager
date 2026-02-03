
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, CreditCard, Activity } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                        Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Welcome back! Here's your financial overview for today.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="inline-flex items-center justify-center rounded-xl bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground shadow-sm hover:bg-secondary/80 transition-colors">
                        Download Report
                    </button>
                    <button className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95">
                        + Add Transaction
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: 'Total Expenses', amount: '$12,450.00', change: '+12.5%', trend: 'up', icon: CreditCard, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                    { title: 'Total Income', amount: '$45,200.00', change: '+8.2%', trend: 'up', icon: Wallet, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                    { title: 'Net Balance', amount: '$32,750.00', change: '+23.1%', trend: 'up', icon: DollarSign, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
                    { title: 'Net Flow', amount: '$5,230.00', change: '-2.4%', trend: 'down', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                ].map((item) => (
                    <div key={item.title} className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                        <div className="flex items-center justify-between">
                            <div className={`p-3 rounded-xl ${item.bg}`}>
                                <item.icon className={`h-6 w-6 ${item.color}`} />
                            </div>
                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${item.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                {item.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                {item.change}
                            </span>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-sm font-medium text-muted-foreground">{item.title}</h3>
                            <div className="mt-1 flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-foreground">{item.amount}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Placeholder for Charts/Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card rounded-2xl p-6 h-96 flex flex-col items-center justify-center text-muted-foreground border-dashed border-2 border-border/50">
                    <Activity className="h-12 w-12 opacity-20 mb-4" />
                    <p>Activity Chart Placeholder</p>
                </div>
                <div className="glass-card rounded-2xl p-6 h-96 flex flex-col items-center justify-center text-muted-foreground border-dashed border-2 border-border/50">
                    <PieChartIcon className="h-12 w-12 opacity-20 mb-4" />
                    <p>Allocation Chart Placeholder</p>
                </div>
            </div>
        </div>
    )
}

function PieChartIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
    )
}
