export default function HubOverviewPage() {
    return (
        <div className="max-w-5xl">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Overview</h1>
            <p className="text-slate-500 mb-8">Welcome to Copallyt Management Hub. Select "Post Monitor" on the left to see Ads Performance.</p>
            
            <div className="grid grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 mb-1">Total Posts Published</h3>
                    <p className="text-3xl font-bold text-slate-900">1,248</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 mb-1">Active Integrations</h3>
                    <p className="text-3xl font-bold text-slate-900">4</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 mb-1">Total Ad Spend (MTD)</h3>
                    <p className="text-3xl font-bold text-slate-900">$4,320</p>
                </div>
            </div>
        </div>
    );
}
