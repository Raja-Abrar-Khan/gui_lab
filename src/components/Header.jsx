import { Search, Menu, ChevronLeft } from 'lucide-react';

export default function Header({ searchVal, setSearchVal, activeTab, setActiveTab }) {
  return (
    <header className="h-16 border-b border-slate-200/80 bg-white px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        {activeTab !== 'dashboard' ? (
          <button
            onClick={() => setActiveTab('dashboard')}
            className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
        ) : (
          <button className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors cursor-pointer">
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="relative flex-1">
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="e.g. files.doc"
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:border-slate-400 focus:bg-white transition-colors placeholder:text-slate-400"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {[
          { id: 'dashboard', label: 'Home' },
          { id: 'chat', label: 'Chat' },
          { id: 'email', label: 'Email' },
          { id: 'videoConf', label: 'Video Call' },
          { id: 'fileTransfer', label: 'Transfers' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  );
}
