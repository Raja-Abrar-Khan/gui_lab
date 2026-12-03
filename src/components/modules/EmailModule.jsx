import { useState } from 'react';
import {
  Inbox,
  Send,
  FileText,
  Trash2,
  Plus,
  X,
  Minimize2,
  Maximize2
} from 'lucide-react';
import BreadcrumbHeader from '../BreadcrumbHeader';

const emails = [
  { id: 1, sender: 'Team Updates', subject: 'Weekly Project Sync', snippet: 'Here are the notes from the last sync session...', date: '10:30 AM', read: false },
  { id: 2, sender: 'Client Service', subject: 'Invoice #4023', snippet: 'Please find attached invoice for review...', date: 'Yesterday', read: true },
  { id: 3, sender: 'Newsletter', subject: 'Top Design Trends', snippet: 'Check out what is new in modern web design...', date: 'Oct 24', read: true },
];

export default function EmailModule({ onBack }) {
  const [selectedMail, setSelectedMail] = useState(emails[0]);
  const [showComposeModal, setShowComposeModal] = useState(true);

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-900 font-sans relative overflow-hidden">
      <BreadcrumbHeader onBack={onBack} title="Email & Dispatches" />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 border-r border-slate-200/80 bg-white p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <button
              onClick={() => setShowComposeModal(true)}
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 font-medium text-xs rounded-xl flex items-center justify-center gap-2 text-white transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-white" /> Compose
            </button>

            <div className="space-y-1 text-xs font-medium">
              <button className="w-full flex items-center justify-between px-3 py-2 bg-slate-100 text-slate-900 rounded-lg cursor-pointer">
                <span className="flex items-center gap-2.5"><Inbox className="w-4 h-4 text-slate-600" /> Inbox</span>
                <span className="text-[10px] bg-slate-900 text-white px-1.5 py-0.5 rounded-full">1</span>
              </button>
              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-colors cursor-pointer">
                <Send className="w-4 h-4 text-slate-400" /> Sent
              </button>
              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-colors cursor-pointer">
                <FileText className="w-4 h-4 text-slate-400" /> Drafts
              </button>
              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-colors cursor-pointer">
                <Trash2 className="w-4 h-4 text-slate-400" /> Trash
              </button>
            </div>
          </div>
        </div>

        {/* Email List */}
        <div className="w-80 border-r border-slate-200/80 bg-white flex flex-col">
          <div className="p-4 border-b border-slate-200/80 font-semibold text-slate-900 text-sm">
            Inbox Dispatches
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {emails.map((mail) => (
              <button
                key={mail.id}
                onClick={() => setSelectedMail(mail)}
                className={`w-full text-left p-4 transition-colors cursor-pointer ${
                  selectedMail?.id === mail.id ? 'bg-slate-50 border-l-3 border-slate-900' : 'hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-900">{mail.sender}</span>
                  <span className="text-[11px] text-slate-400">{mail.date}</span>
                </div>
                <h4 className="text-xs font-medium text-slate-700 truncate mb-1">{mail.subject}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-2">{mail.snippet}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Mail Viewer */}
        <div className="flex-1 bg-slate-50 p-8 overflow-y-auto">
          {selectedMail && (
            <div className="bg-white border border-slate-200/90 rounded-2xl p-8 shadow-xs space-y-4 max-w-3xl">
              <h2 className="text-lg font-semibold text-slate-900">{selectedMail.subject}</h2>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-xs text-slate-500">
                <span>From: <strong className="text-slate-900">{selectedMail.sender}</strong></span>
                <span>{selectedMail.date}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedMail.snippet}</p>
            </div>
          )}
        </div>
      </div>

      {/* Floatable Compose Modal */}
      {showComposeModal && (
        <div className="absolute bottom-6 right-10 w-[460px] bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden z-40">
          <div className="bg-slate-50 px-4 py-3 flex items-center justify-between border-b border-slate-200/80">
            <span className="font-semibold text-xs text-slate-900">New Dispatch</span>
            <div className="flex items-center gap-2 text-slate-400">
              <button className="hover:text-slate-700 cursor-pointer"><Minimize2 className="w-3.5 h-3.5" /></button>
              <button className="hover:text-slate-700 cursor-pointer"><Maximize2 className="w-3.5 h-3.5" /></button>
              <button onClick={() => setShowComposeModal(false)} className="hover:text-slate-700 cursor-pointer"><X className="w-3.5 h-3.5" /></button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center border-b border-slate-100 pb-2 text-xs">
              <span className="w-14 text-slate-400">To</span>
              <span className="bg-slate-100 text-slate-800 border border-slate-200 font-medium px-2.5 py-0.5 rounded-full text-xs">Jane Doe</span>
            </div>
            <div className="flex items-center border-b border-slate-100 pb-2 text-xs">
              <span className="w-14 text-slate-400">Subject</span>
              <input type="text" defaultValue="Project Proposal Review" className="flex-1 font-medium text-slate-900 bg-transparent focus:outline-none" />
            </div>
            <textarea
              rows="5"
              defaultValue={`Hi Jane,\n\nPlease find attached the latest revision of the project proposal for the upcoming quarter.`}
              className="w-full text-xs text-slate-700 bg-transparent focus:outline-none resize-none leading-relaxed"
            />

            <div className="flex items-center justify-end pt-2 border-t border-slate-100">
              <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-xl transition-colors cursor-pointer">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
