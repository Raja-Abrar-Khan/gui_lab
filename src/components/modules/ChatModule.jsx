import { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  Smile, 
  Paperclip, 
  Send, 
  ChevronDown,
  X,
  Copy,
  Hash,
  Server,
  ShieldCheck,
  CheckCircle2,
  Key,
  Lock,
  RefreshCw,
  Eye,
  EyeOff,
  Terminal,
  Activity
} from 'lucide-react';
import BreadcrumbHeader from '../BreadcrumbHeader';

const quantumNodes = [
  { id: 'iiser-bhopal', name: 'IISER Bhopal', channel: '#iiser-bhopal', ip: '192.168.1.104', status: 'Active Link' },
  { id: 'iit-roorkee', name: 'IIT Roorkee', channel: '#iit-roorkee', ip: '192.168.1.101', status: 'Connected' },
  { id: 'iisc-bangalore', name: 'IISc Bangalore', channel: '#iisc-bangalore', ip: '192.168.1.105', status: 'Idle' },
  { id: 'iit-delhi', name: 'IIT Delhi', channel: '#iit-delhi', ip: '192.168.1.108', status: 'Idle' },
  { id: 'iit-jammu', name: 'IIT Jammu', channel: '#iit-jammu', ip: '192.168.1.112', status: 'Idle' },
];

export default function ChatModule({ connectedNode, onBack }) {
  const [activeNode, setActiveNode] = useState(() => {
    if (connectedNode?.name) {
      return {
        id: connectedNode.id || 'custom-node',
        name: connectedNode.name,
        channel: `#${connectedNode.name.toLowerCase().replace(/\s+/g, '-')}`,
        ip: connectedNode.ip || '127.0.0.1',
        status: 'Active Link'
      };
    }
    return quantumNodes[0];
  });
  const [messages, setMessages] = useState([]);
  const [inputMsg, setInputMsg] = useState('');
  const [qkdKeys, setQkdKeys] = useState([]);
  const [selectedKeyId, setSelectedKeyId] = useState(() => Number(sessionStorage.getItem('selectedKeyId')) || 1);
  const [backendOnline, setBackendOnline] = useState(false);
  const [sending, setSending] = useState(false);
  const [expandedTelemetry, setExpandedTelemetry] = useState({});
  const [verificationResult, setVerificationResult] = useState({});
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // 1. Fetch available QKD keys from backend
  const fetchQkdKeys = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/qkd/keys');
      if (res.ok) {
        const data = await res.json();
        if (data.keys && data.keys.length > 0) {
          setQkdKeys(data.keys);
          setBackendOnline(true);
          // Default to first active key if not yet set
          if (!selectedKeyId || !data.keys.some(k => k.id === selectedKeyId)) {
            setSelectedKeyId(data.keys[0].id);
          }
        }
      } else {
        setBackendOnline(false);
      }
    } catch (err) {
      setBackendOnline(false);
    }
  };

  // 2. Fetch messages for active channel
  const fetchMessages = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/chat/messages?channel=${encodeURIComponent(activeNode.channel)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.messages) {
          setMessages(data.messages);
          setBackendOnline(true);
        }
      }
    } catch (err) {
      // Keep existing messages on network error
    }
  };

  useEffect(() => {
    fetchQkdKeys();
    fetchMessages();

    // Poll messages every 2.5 seconds for real-time multi-window / multi-PC sync
    const interval = setInterval(() => {
      fetchMessages();
    }, 2500);

    return () => clearInterval(interval);
  }, [activeNode]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle Send Encrypted Message
  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const textToSend = inputMsg.trim();
    setInputMsg('');
    setSending(true);

    try {
      const res = await fetch('http://localhost:8000/api/chat/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: `Alice (${activeNode.name} Link)`,
          channel: activeNode.channel,
          text: textToSend,
          key_id: selectedKeyId
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.message) {
          setMessages(prev => [...prev, data.message]);
        }
      } else {
        // Fallback local append if backend is offline
        setMessages(prev => [
          ...prev,
          {
            id: Date.now(),
            sender: 'You (Local Fallback)',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
            text: textToSend,
            badge: `KEY #${selectedKeyId}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            channel: activeNode.channel
          }
        ]);
      }
    } catch (err) {
      console.error("Failed to send encrypted message:", err);
    } finally {
      setSending(false);
    }
  };

  // Verify Decryption (Zero-Knowledge proof)
  const handleVerifyDecryption = async (msgId, keyId, ivHex, ciphertextHex) => {
    try {
      const res = await fetch('http://localhost:8000/api/chat/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key_id: keyId,
          iv_hex: ivHex,
          ciphertext_hex: ciphertextHex
        })
      });
      if (res.ok) {
        const data = await res.json();
        setVerificationResult(prev => ({
          ...prev,
          [msgId]: data
        }));
      }
    } catch (err) {
      setVerificationResult(prev => ({
        ...prev,
        [msgId]: { status: 'ERROR', detail: 'Could not connect to QKMS' }
      }));
    }
  };

  const toggleTelemetry = (msgId) => {
    setExpandedTelemetry(prev => ({
      ...prev,
      [msgId]: !prev[msgId]
    }));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Breadcrumb Header */}
      <BreadcrumbHeader onBack={onBack} title="Quantum Nodes Chat & Messaging" />

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Channels Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200/80 p-4 space-y-4 flex flex-col">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2.5 px-1">Node Channels</span>
            <div className="space-y-1">
              {quantumNodes.map((node) => {
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNode(node)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Hash className={`w-3.5 h-3.5 ${isActive ? 'text-slate-300' : 'text-slate-400'}`} />
                      <span>{node.id}</span>
                    </div>
                    <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* QKD Key Selection Sidebar Box */}
          <div className="mt-auto p-3.5 bg-slate-50 border border-slate-200/90 rounded-xl">
            <div className="flex items-center gap-2 text-slate-700 text-xs font-semibold mb-2">
              <Key className="w-3.5 h-3.5 text-slate-500" />
              <span>Active QKD Key</span>
            </div>
            <select
              value={selectedKeyId}
              onChange={(e) => setSelectedKeyId(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 text-slate-900 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-slate-400 font-mono"
            >
              {qkdKeys.length > 0 ? (
                qkdKeys.map((k) => (
                  <option key={k.id} value={k.id}>
                    Key #{k.id} ({k.protocol} - {k.length}b)
                  </option>
                ))
              ) : (
                <option value={1}>Key #1 (Default BB84)</option>
              )}
            </select>
            <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between font-mono">
              <span>Cipher:</span>
              <span className="text-emerald-700 font-semibold">AES-256-CBC</span>
            </div>
          </div>
        </div>

        {/* Middle Main Chat Panel */}
        <div className="flex-1 flex flex-col bg-slate-50">
          {/* Top Channel Header */}
          <div className="h-14 border-b border-slate-200/80 px-6 flex items-center justify-between flex-shrink-0 bg-white">
            <div className="flex items-center gap-3 font-semibold text-slate-900 text-sm">
              <span className="flex items-center gap-1.5 text-slate-900">
                <Server className="w-4 h-4 text-slate-500" /> {activeNode.channel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-mono flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3 h-3" /> {activeNode.name} ({activeNode.ip})
              </span>
            </div>

            {/* QKD Status Pill */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200/80 rounded-full text-xs font-mono text-slate-700">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>Key #{selectedKeyId}</span>
              </div>
              <span
                className={`w-2.5 h-2.5 rounded-full ${backendOnline ? 'bg-emerald-500' : 'bg-amber-500'}`}
                title={backendOnline ? 'QKMS Backend Online' : 'Backend Offline'}
              />
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs">
                <Lock className="w-7 h-7 text-slate-300 mb-2" />
                <p className="text-slate-600 font-medium">No messages yet in {activeNode.channel}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Send a message to encrypt it with QKD Key #{selectedKeyId}</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="flex gap-3.5 group">
                  <img
                    src={msg.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                    alt={msg.sender}
                    className="w-9 h-9 rounded-xl object-cover flex-shrink-0 mt-0.5 border border-slate-200"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-900 text-xs">{msg.sender}</span>
                      {msg.badge && (
                        <span className="text-[10px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/80 font-mono flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          {msg.badge}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">{msg.time}</span>
                    </div>

                    {/* Decrypted Plaintext message */}
                    <p className="text-sm text-slate-800 leading-relaxed mb-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 shadow-xs">
                      {msg.text}
                    </p>

                    {/* Cryptographic Telemetry Box */}
                    {msg.ciphertext_hex && (
                      <div className="mb-2">
                        <button
                          onClick={() => toggleTelemetry(msg.id)}
                          className="text-[11px] font-mono text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {expandedTelemetry[msg.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{expandedTelemetry[msg.id] ? 'Hide Ciphertext & Telemetry' : 'View Ciphertext & Telemetry'}</span>
                        </button>

                        {expandedTelemetry[msg.id] && (
                          <div className="mt-2 p-3 bg-white border border-slate-200 rounded-xl font-mono text-[11px] text-slate-700 space-y-1.5 shadow-xs">
                            <div className="flex justify-between items-center text-slate-500 border-b border-slate-100 pb-1">
                              <span>ENCRYPTION: AES-256-CBC</span>
                              <span className="text-emerald-700 font-semibold">QKD KEY #{msg.key_id}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">IV (16 bytes): </span>
                              <span className="text-slate-800 break-all">{msg.iv_hex}</span>
                            </div>
                            <div>
                              <span className="text-slate-400">Ciphertext: </span>
                              <span className="text-slate-600 break-all">{msg.ciphertext_hex}</span>
                            </div>

                            {/* Verify Decryption Button */}
                            <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                              <button
                                onClick={() => handleVerifyDecryption(msg.id, msg.key_id, msg.iv_hex, msg.ciphertext_hex)}
                                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg text-[11px] text-slate-700 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <Terminal className="w-3 h-3" />
                                <span>Verify Peer Decryption (Bob QKMS)</span>
                              </button>

                              {verificationResult[msg.id] && (
                                <span className={`text-[11px] font-medium ${verificationResult[msg.id].status === 'SUCCESS' ? 'text-emerald-700' : 'text-rose-600'} flex items-center gap-1`}>
                                  <CheckCircle2 className="w-3 h-3" />
                                  {verificationResult[msg.id].status === 'SUCCESS' ? 'Verified Match' : 'Decrypt Failed'}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Reactions Pill */}
                    {msg.reactions && (
                      <div className="flex items-center gap-1.5 mb-1">
                        {msg.reactions.map((r, i) => (
                          <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-600 rounded-full text-[11px]">
                            {r}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Box */}
          <div className="p-4 border-t border-slate-200/80 bg-white">
            <form onSubmit={handleSend} className="border border-slate-200 focus-within:border-slate-400 rounded-xl p-2 bg-slate-50 focus-within:bg-white transition-colors">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder={`Message ${activeNode.name} (encrypted with Key #${selectedKeyId})...`}
                className="w-full px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none bg-transparent"
                disabled={sending}
              />
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 px-2 text-slate-500">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Secured via QKMS Key #{selectedKeyId}</span>
                </div>
                <button
                  type="submit"
                  disabled={sending || !inputMsg.trim()}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {sending ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                  <span>Send</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Telemetry Side Panel */}
        <div className="w-80 flex flex-col bg-white border-l border-slate-200/80">
          <div className="h-14 border-b border-slate-200/80 px-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 text-xs flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-slate-500" />
              <span>QKD Peer Telemetry</span>
            </h3>
            <button onClick={fetchQkdKeys} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-900 transition-colors cursor-pointer" title="Refresh Keys">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="px-4 py-3 border-b border-slate-100">
            <span className="text-xs text-slate-500 font-medium">Available QKMS Keys ({qkdKeys.length})</span>
          </div>

          {/* List of Keys in Side Panel */}
          <div className="flex-1 p-3 space-y-2 overflow-y-auto font-mono text-xs">
            {qkdKeys.slice(0, 8).map((k) => {
              const isSelected = selectedKeyId === k.id;
              return (
                <div
                  key={k.id}
                  onClick={() => setSelectedKeyId(k.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold ${isSelected ? 'text-white' : 'text-slate-900'}`}>Key ID #{k.id}</span>
                    <span className={`px-1.5 py-0.5 text-[10px] rounded font-medium ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                    }`}>
                      {k.status}
                    </span>
                  </div>
                  <div className={`text-[10px] flex justify-between ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    <span>{k.protocol} ({k.length} bits)</span>
                    <span>{k.owner}</span>
                  </div>
                  <div className={`text-[10px] truncate mt-1 ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                    Bits: {k.preview}
                  </div>
                </div>
              );
            })}
          </div>

          {/* QKD Security Guarantee Footer */}
          <div className="p-3.5 border-t border-slate-200/80 bg-slate-50 text-[11px] text-slate-500 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Zero raw key bits sent over wire. Synchronized via Key IDs only.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
