import { useState } from 'react';
import {
  Cpu,
  MessageSquare,
  Mail,
  Video,
  PlaySquare,
  Send,
  HardDrive,
  Search,
  FileText,
  ArrowRight
} from 'lucide-react';

const mainModules = [
  { id: 'chat', label: 'Chat', icon: MessageSquare, accent: 'text-blue-600 bg-blue-50', desc: 'Encrypted channels & key verification' },
  { id: 'email', label: 'Email', icon: Mail, accent: 'text-indigo-600 bg-indigo-50', desc: 'Dispatches & mail client' },
  { id: 'videoConf', label: 'Video Call', icon: Video, accent: 'text-emerald-600 bg-emerald-50', desc: 'P2P AES-GCM teleconference' },
  { id: 'videoPlayer', label: 'Video Player', icon: PlaySquare, accent: 'text-violet-600 bg-violet-50', desc: 'Media stream & library' },
  { id: 'fileTransfer', label: 'File Transfer', icon: Send, accent: 'text-teal-600 bg-teal-50', desc: 'Authenticated TCP file transfer' },
  { id: 'cloudStorage', label: 'Cloud Storage', icon: HardDrive, accent: 'text-slate-700 bg-slate-100', desc: 'Distributed vault storage' },
];

const recentFiles = [
  { name: 'project_proposal.pdf', size: '12 MB', type: 'PDF Document' },
  { name: 'session_recording.mp4', size: '320 MB', type: 'Video' },
  { name: 'system_log.txt', size: '45 KB', type: 'Text File' },
];

export default function QuickAccessGrid({ connectedNode, onModuleSelect }) {
  const [searchVal, setSearchVal] = useState('');

  const handleSystemInterfaceClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onModuleSelect) {
      onModuleSelect('systemInterface');
    }
  };

  const filteredModules = mainModules.filter((m) =>
    m.label.toLowerCase().includes(searchVal.toLowerCase()) ||
    m.desc.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <div className="h-full w-full overflow-y-auto bg-slate-50">
      <div className="p-8 max-w-6xl mx-auto flex flex-col gap-7">
        {/* Top Header & Search */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-200/80">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Quantum Lab Workspace</h1>
            <p className="text-xs text-slate-500 mt-1">Select a module or configure your QKD node session</p>
          </div>
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search modules..."
              className="w-full bg-white border border-slate-200 text-slate-900 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-slate-400 transition-colors placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Connected Node Status Bar — shown only after a BB84 connection is established */}
        {connectedNode && (
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-500">BB84 Connected:</span>
                  <h3 className="text-sm font-semibold text-slate-900">{connectedNode.name}</h3>
                  <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/80">
                    {connectedNode.ip}
                  </span>
                  {connectedNode.keyId && (
                    <span className="text-[11px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/80">
                      Key #{connectedNode.keyId} Active
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {connectedNode.peerSynced
                    ? `Key #${connectedNode.keyId} synchronized with peer (${connectedNode.ip})`
                    : 'Local BB84 key active • Ready for Video Call, Chat & File Transfer'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onModuleSelect && onModuleSelect('videoConf')}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" /> Video Call
              </button>
              <button
                type="button"
                onClick={() => onModuleSelect && onModuleSelect('chat')}
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors border border-slate-200 cursor-pointer flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-slate-500" /> Chat Node
              </button>
            </div>
          </div>
        )}

        {/* System Interface Primary Card */}
        <div>
          <div
            role="button"
            tabIndex={0}
            onClick={handleSystemInterfaceClick}
            onKeyDown={(e) => e.key === 'Enter' && handleSystemInterfaceClick(e)}
            className="w-full p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-sm transition-all duration-150 text-left flex items-center justify-between cursor-pointer group select-none"
          >
            <div className="flex items-center gap-4 pointer-events-none">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">System Interface</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure peer nodes, run SimulaQron BB84 key generation, and manage active QKD keys
                </p>
              </div>
            </div>
            <span className="px-4 py-2 rounded-xl bg-slate-100 group-hover:bg-slate-900 text-slate-700 group-hover:text-white text-xs font-medium transition-colors pointer-events-none flex-shrink-0 ml-4 flex items-center gap-1.5">
              Open Workflow <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Application Modules Grid */}
        <div>
          <h2 className="text-sm font-semibold text-slate-900 mb-3.5">Applications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onModuleSelect && onModuleSelect(mod.id)}
                  className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm transition-all duration-150 text-left group cursor-pointer flex flex-col justify-between h-36"
                >
                  <div className={`w-10 h-10 rounded-xl ${mod.accent} flex items-center justify-center transition-transform duration-150 group-hover:scale-105`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{mod.label}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{mod.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Files */}
        <div>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-sm font-semibold text-slate-900">Recent Files</h2>
            <button
              type="button"
              onClick={() => onModuleSelect && onModuleSelect('cloudStorage')}
              className="text-xs text-slate-600 hover:text-slate-900 font-medium cursor-pointer flex items-center gap-1 transition-colors"
            >
              Open Storage Vault <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentFiles.map((file, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-xl p-4 flex items-center gap-3.5 hover:border-slate-300 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-medium text-slate-900 truncate">{file.name}</h4>
                  <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500">
                    <span>{file.type}</span>
                    <span>{file.size}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
