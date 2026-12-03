import { useState } from 'react';
import { 
  Home, 
  Cpu,
  MessageSquare, 
  Mail, 
  Video, 
  PlaySquare, 
  Send, 
  HardDrive 
} from 'lucide-react';

import QuickAccessGrid from './components/QuickAccessGrid';
import SystemInterfaceModule from './components/modules/SystemInterfaceModule';
import ChatModule from './components/modules/ChatModule';
import EmailModule from './components/modules/EmailModule';
import VideoConfModule from './components/modules/VideoConfModule';
import VideoPlayerModule from './components/modules/VideoPlayerModule';
import FileTransferModule from './components/modules/FileTransferModule';
import CloudStorageModule from './components/modules/CloudStorageModule';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Load connected node from sessionStorage or fallback to default (IIT Roorkee)
  const [connectedNode, setConnectedNode] = useState(() => {
    try {
      const saved = sessionStorage.getItem('connectedNode');
      return saved ? JSON.parse(saved) : { id: 'iit-roorkee', name: 'IIT Roorkee', ip: '192.168.1.101', status: 'Online', latency: '0.4 ms', protocol: 'BB84' };
    } catch {
      return { id: 'iit-roorkee', name: 'IIT Roorkee', ip: '192.168.1.101', status: 'Online', latency: '0.4 ms', protocol: 'BB84' };
    }
  });

  const handleUpdateConnectedNode = (node) => {
    setConnectedNode(node);
    try {
      sessionStorage.setItem('connectedNode', JSON.stringify(node));
    } catch {
      // ignore storage errors
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'systemInterface', label: 'System Interface', icon: Cpu },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'videoConf', label: 'Video Call', icon: Video },
    { id: 'videoPlayer', label: 'Video Player', icon: PlaySquare },
    { id: 'fileTransfer', label: 'File Transfer', icon: Send },
    { id: 'cloudStorage', label: 'Cloud Storage', icon: HardDrive },
  ];

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'home':
        return <QuickAccessGrid connectedNode={connectedNode} onModuleSelect={(id) => setActiveTab(id)} />;
      case 'systemInterface':
        return <SystemInterfaceModule connectedNode={connectedNode} onNodeSelect={handleUpdateConnectedNode} onBack={() => setActiveTab('home')} />;
      case 'chat':
        return <ChatModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      case 'email':
        return <EmailModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      case 'videoConf':
        return <VideoConfModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      case 'videoPlayer':
        return <VideoPlayerModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      case 'fileTransfer':
        return <FileTransferModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      case 'cloudStorage':
        return <CloudStorageModule connectedNode={connectedNode} onBack={() => setActiveTab('home')} />;
      default:
        return <QuickAccessGrid connectedNode={connectedNode} onModuleSelect={(id) => setActiveTab(id)} />;
    }
  };

  return (
    <div className="w-screen h-screen bg-slate-50 text-slate-900 flex overflow-hidden font-sans select-none">
      {/* Left Navigation Rail */}
      <aside className="w-20 bg-white border-r border-slate-200/80 flex flex-col items-center py-5 justify-between z-30 flex-shrink-0">
        <div className="flex flex-col items-center gap-2 w-full px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                className={`relative w-full py-2.5 px-1 rounded-xl transition-all duration-150 flex flex-col items-center gap-1 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4.5 h-4.5" strokeWidth={isActive ? 2.2 : 1.8} />
                <span className="text-[10px] font-medium leading-none tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* User Profile Avatar */}
        <div
          className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-semibold text-slate-700 text-xs cursor-pointer hover:bg-slate-200/70 transition-colors"
          title="Local Node Operator"
        >
          OP
        </div>
      </aside>

      {/* Main App Canvas */}
      <main key={activeTab} className="flex-1 h-full overflow-hidden relative bg-slate-50 animate-view-enter">
        {renderActiveModule()}
      </main>
    </div>
  );
}
