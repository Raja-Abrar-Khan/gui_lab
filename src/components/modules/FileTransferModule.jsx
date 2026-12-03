import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Upload, 
  RefreshCw,
  FolderOpen,
  Key,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Download,
  Server,
  FileText
} from 'lucide-react';
import BreadcrumbHeader from '../BreadcrumbHeader';

export default function FileTransferModule({ connectedNode, onBack }) {
  const [transfers, setTransfers] = useState([]);
  const [qkdKeys, setQkdKeys] = useState([]);
  const [selectedKeyId, setSelectedKeyId] = useState(() => Number(sessionStorage.getItem('selectedKeyId')) || 1);
  const [peerIp, setPeerIp] = useState(() => connectedNode?.ip || '127.0.0.1');
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const fileInputRef = useRef(null);

  // 1. Fetch available QKD keys
  const fetchKeys = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/qkd/keys');
      if (res.ok) {
        const data = await res.json();
        if (data.keys && data.keys.length > 0) {
          setQkdKeys(data.keys);
          if (!selectedKeyId || !data.keys.some(k => k.id === selectedKeyId)) {
            setSelectedKeyId(data.keys[0].id);
          }
        }
      }
    } catch (err) {
      console.error("Failed to fetch QKD keys:", err);
    }
  };

  // 2. Fetch transfer history
  const fetchTransfers = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/files/transfers');
      if (res.ok) {
        const data = await res.json();
        if (data.transfers) {
          setTransfers(data.transfers);
        }
      }
    } catch (err) {
      console.error("Failed to fetch transfers:", err);
    }
  };

  useEffect(() => {
    fetchKeys();
    fetchTransfers();

    const interval = setInterval(fetchTransfers, 3000);
    return () => clearInterval(interval);
  }, []);

  // 3. Handle file selection & upload
  const handleSelectFiles = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      setStatusMessage({ type: 'info', text: `Encrypting ${file.name} with QKD Key #${selectedKeyId}...` });

      const formData = new FormData();
      formData.append('file', file);
      formData.append('peer_ip', peerIp);
      formData.append('key_id', selectedKeyId);

      try {
        const res = await fetch('http://localhost:8000/api/files/send', {
          method: 'POST',
          body: formData
        });

        if (res.ok) {
          const data = await res.json();
          setStatusMessage({ type: 'success', text: `Successfully encrypted and transferred ${file.name} to ${peerIp}!` });
          fetchTransfers();
        } else {
          const errData = await res.json().catch(() => ({ detail: 'Upload error' }));
          setStatusMessage({ type: 'error', text: `Transfer failed: ${errData.detail}` });
        }
      } catch (err) {
        setStatusMessage({ type: 'error', text: `Network error: ${err.message}` });
      } finally {
        setUploading(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Breadcrumb Header */}
      <BreadcrumbHeader onBack={onBack} title="Quantum P2P File Transfer Hub" />

      {/* Hidden Native File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleSelectFiles}
        className="hidden"
      />

      <div className="flex-1 p-8 overflow-y-auto flex flex-col gap-6 max-w-6xl mx-auto w-full">
        {/* Header Stat Area */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-slate-700" />
              <span>Encrypted File Transfer</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              End-to-end AES-256-GCM file transmission secured by BB84 quantum keys.
            </p>
          </div>

          <button
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white rounded-xl text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer"
          >
            {uploading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FolderOpen className="w-4 h-4" />}
            <span>{uploading ? 'Encrypting & Sending...' : 'Select & Send File'}</span>
          </button>
        </div>

        {/* QKD Control Bar (Peer IP + Key Selector) */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-medium text-slate-700">QKD Key ID:</span>
              <select
                value={selectedKeyId}
                onChange={(e) => setSelectedKeyId(Number(e.target.value))}
                className="bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-slate-400 font-mono"
              >
                {qkdKeys.map((k) => (
                  <option key={k.id} value={k.id}>
                    Key #{k.id} ({k.protocol} - 256b)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-medium text-slate-700">Peer Receiver IP:</span>
              <input
                type="text"
                value={peerIp}
                onChange={(e) => setPeerIp(e.target.value)}
                placeholder="e.g. 192.168.1.104"
                className="bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-slate-400 font-mono w-36"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/80">
            <ShieldCheck className="w-4 h-4" />
            <span>TCP Port 6001 Active</span>
          </div>
        </div>

        {/* Status Notification Banner */}
        {statusMessage && (
          <div className={`p-3 rounded-xl border text-xs font-mono flex items-center justify-between ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : statusMessage.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}>
            <span>{statusMessage.text}</span>
            <button onClick={() => setStatusMessage(null)} className="hover:opacity-75 cursor-pointer px-1">✕</button>
          </div>
        )}

        {/* Action Panel Cards: Send & Receive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Send Box */}
          <div
            onClick={() => !uploading && fileInputRef.current?.click()}
            className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-sm cursor-pointer transition-all group flex flex-col items-center justify-center text-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">Send File with QKD Key #{selectedKeyId}</h3>
              <p className="text-xs text-slate-500 mt-1">Encrypts payload locally and sends to {peerIp}:6001</p>
            </div>
          </div>

          {/* Receive Box */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">File Receiver Active</h3>
              <p className="text-xs text-slate-500 mt-1">Listening on TCP Port 6001 (auto-decrypts with local QKMS)</p>
            </div>
          </div>
        </div>

        {/* Active Transfers List */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-slate-500" />
              <span>Transfer History</span>
            </h2>
            <span className="text-xs text-slate-500 font-mono">{transfers.length} Files</span>
          </div>

          <div className="space-y-3 overflow-y-auto flex-1">
            {transfers.length === 0 ? (
              <div className="h-40 flex flex-col items-center justify-center text-slate-400 text-xs">
                <FileText className="w-7 h-7 text-slate-300 mb-2" />
                <p className="text-slate-600 font-medium">No file transfers recorded yet</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Select a file above to send it with QKD encryption</p>
              </div>
            ) : (
              transfers.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        item.direction === 'send' ? 'bg-slate-200/70 text-slate-700' : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                      }`}>
                        {item.direction === 'send' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-semibold text-slate-900">{item.name}</h4>
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white text-slate-600 border border-slate-200">
                            Key #{item.key_id}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 font-mono">
                          {item.direction === 'send' ? `Sent to ${item.peer}` : `Received from ${item.peer}`} • {item.size} • {item.timestamp}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-xs font-mono font-medium text-emerald-700 flex items-center gap-1 justify-end">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {item.status}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">SHA-256: {item.sha256}</span>
                      </div>

                      {item.direction === 'receive' && (
                        <a
                          href={`http://localhost:8000/api/files/download/${encodeURIComponent(item.name)}`}
                          download={item.name}
                          className="p-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg transition-colors flex items-center gap-1 text-xs"
                          title="Download Decrypted File"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${item.progress || 100}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
