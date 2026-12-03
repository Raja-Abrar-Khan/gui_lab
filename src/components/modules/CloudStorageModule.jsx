import { useState } from 'react';
import {
  HardDrive,
  Folder,
  FileText,
  Image as ImageIcon,
  Film,
  Music,
  UploadCloud,
  Download
} from 'lucide-react';
import BreadcrumbHeader from '../BreadcrumbHeader';

const filesList = [
  { name: 'Project_Design_Mockups.fig', category: 'Design', size: '142 MB', updated: '2 hours ago', icon: ImageIcon },
  { name: 'Quarterly_Financial_Report.xlsx', category: 'Documents', size: '14 MB', updated: 'Yesterday', icon: FileText },
  { name: 'App_Demo_Video_Final.mp4', category: 'Videos', size: '1.2 GB', updated: 'Sep 24', icon: Film },
  { name: 'Background_Audio_Track.wav', category: 'Audio', size: '45 MB', updated: 'Sep 20', icon: Music },
];

export default function CloudStorageModule({ onBack }) {
  const [files] = useState(filesList);

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <BreadcrumbHeader onBack={onBack} title="Cloud Storage Vault" />

      <div className="flex-1 p-8 overflow-y-auto max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6 pb-5 border-b border-slate-200/80">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Cloud Storage Vault</h1>
            <p className="text-xs text-slate-500 mt-1">Encrypted personal & team file drive</p>
          </div>

          <button className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer">
            <UploadCloud className="w-4 h-4" /> Upload New File
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">Storage Consumption</h3>
              <span className="text-xs text-slate-500 font-mono">1.41 GB of 100 GB used (1.41%)</span>
            </div>
          </div>

          <div className="w-72 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/80">
            <div className="bg-slate-900 h-full w-[4%] rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex items-center gap-3">
            <Folder className="w-7 h-7 text-blue-600" />
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Documents</h4>
              <span className="text-[11px] text-slate-500">140 Files</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex items-center gap-3">
            <Folder className="w-7 h-7 text-violet-600" />
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Images & Assets</h4>
              <span className="text-[11px] text-slate-500">820 Files</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex items-center gap-3">
            <Folder className="w-7 h-7 text-teal-600" />
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Videos & Media</h4>
              <span className="text-[11px] text-slate-500">45 Files</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200/90 flex items-center gap-3">
            <Folder className="w-7 h-7 text-emerald-600" />
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Archives</h4>
              <span className="text-[11px] text-slate-500">12 Files</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs flex flex-col">
          <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider grid grid-cols-12">
            <span className="col-span-6">File Name</span>
            <span className="col-span-2">Category</span>
            <span className="col-span-2">Size</span>
            <span className="col-span-2 text-right">Action</span>
          </div>

          <div className="divide-y divide-slate-100 overflow-y-auto">
            {files.map((file, idx) => {
              const Icon = file.icon;
              return (
                <div key={idx} className="px-6 py-3.5 hover:bg-slate-50 text-xs grid grid-cols-12 items-center transition-colors">
                  <div className="col-span-6 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium text-slate-900 block">{file.name}</span>
                      <span className="text-[11px] text-slate-400">{file.updated}</span>
                    </div>
                  </div>
                  <span className="col-span-2 text-slate-600">{file.category}</span>
                  <span className="col-span-2 text-slate-500 font-mono">{file.size}</span>
                  <div className="col-span-2 text-right flex items-center justify-end gap-3">
                    <button className="text-slate-700 hover:text-slate-900 font-medium flex items-center gap-1 cursor-pointer">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
