import { Activity, ArrowUpRight, ArrowDownRight, MousePointerClick, Eye, DollarSign } from "lucide-react";

export default function PostMonitorPage() {
    return (
        <div className="max-w-6xl">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Post Monitor</h1>
                    <p className="text-slate-500">Track and monitor your social media posts and ads performance across connected integrations.</p>
                </div>
                <div className="flex gap-2">
                    <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 outline-none">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Month</option>
                    </select>
                    <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 outline-none">
                        <option>All Platforms</option>
                        <option>Facebook</option>
                        <option>Instagram</option>
                        <option>TikTok</option>
                    </select>
                </div>
            </div>

            {/* Metrics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <MetricCard title="Total Reach" value="245.8K" trend="+12.5%" isPositive={true} icon={<Eye className="w-4 h-4 text-blue-500" />} />
                <MetricCard title="Total Engagement" value="32.4K" trend="+5.2%" isPositive={true} icon={<Activity className="w-4 h-4 text-purple-500" />} />
                <MetricCard title="Link Clicks" value="4,820" trend="-1.4%" isPositive={false} icon={<MousePointerClick className="w-4 h-4 text-amber-500" />} />
                <MetricCard title="Cost per Click (Avg)" value="$0.85" trend="-10.2%" isPositive={true} icon={<DollarSign className="w-4 h-4 text-emerald-500" />} />
            </div>

            {/* Performance Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                    <h2 className="font-semibold text-slate-900">Recent Ads & Posts Performance</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">Post Title / Campaign</th>
                                <th className="px-6 py-4 font-medium">Platform</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Reach</th>
                                <th className="px-6 py-4 font-medium text-right">Clicks</th>
                                <th className="px-6 py-4 font-medium text-right">Spend</th>
                                <th className="px-6 py-4 font-medium text-right">CPC</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            <TableRow 
                                title="Summer Promotion 2026 - Video Ad" 
                                platform="Facebook Ads" 
                                status="Active"
                                reach="125,400" clicks="2,150" spend="$450.00" cpc="$0.21" 
                            />
                            <TableRow 
                                title="New Product Launch Reveal" 
                                platform="Instagram" 
                                status="Active"
                                reach="84,200" clicks="1,420" spend="$320.00" cpc="$0.23" 
                            />
                            <TableRow 
                                title="Weekend Flash Sale Retargeting" 
                                platform="Facebook Ads" 
                                status="Paused"
                                reach="12,500" clicks="850" spend="$150.00" cpc="$0.18" 
                            />
                            <TableRow 
                                title="Organic: Tech Tips Weekly" 
                                platform="LinkedIn" 
                                status="Published"
                                reach="8,450" clicks="240" spend="$0.00" cpc="$0.00" 
                            />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, trend, isPositive, icon }: any) {
    return (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-500">{title}</span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                    {icon}
                </div>
            </div>
            <div className="flex items-baseline gap-2 mt-auto">
                <span className="text-2xl font-bold text-slate-900">{value}</span>
                <span className={`flex items-center text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                    {isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                    {trend}
                </span>
            </div>
        </div>
    );
}

function TableRow({ title, platform, status, reach, clicks, spend, cpc }: any) {
    const isAds = spend !== "$0.00";
    return (
        <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4">
                <div className="font-medium text-slate-900">{title}</div>
                <div className="text-xs text-slate-400 mt-0.5">{isAds ? 'Ad Campaign' : 'Organic Post'}</div>
            </td>
            <td className="px-6 py-4">
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                    {platform}
                </span>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${
                    status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                    status === 'Paused' ? 'bg-amber-50 text-amber-700' :
                    'bg-blue-50 text-blue-700'
                }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                        status === 'Active' ? 'bg-emerald-500' :
                        status === 'Paused' ? 'bg-amber-500' :
                        'bg-blue-500'
                    }`}></span>
                    {status}
                </span>
            </td>
            <td className="px-6 py-4 text-right text-slate-600">{reach}</td>
            <td className="px-6 py-4 text-right text-slate-600">{clicks}</td>
            <td className="px-6 py-4 text-right font-medium text-slate-900">{spend}</td>
            <td className="px-6 py-4 text-right text-slate-600">{cpc}</td>
        </tr>
    );
}
