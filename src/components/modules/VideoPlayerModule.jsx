import { useState, useRef } from 'react';
import {
  Play,
  Heart,
  Share2,
  Maximize,
  Tv,
  Film,
  CheckCircle2,
  Lock
} from 'lucide-react';
import BreadcrumbHeader from '../BreadcrumbHeader';

const quantumVideoPlaylist = [
  {
    id: 'HGRQmHkRtZU',
    title: 'Quantum Networking & QKD Principles',
    channel: 'Quantum Lab Stream',
    views: '124,500 views',
    embedUrl: 'https://www.youtube.com/embed/HGRQmHkRtZU?autoplay=1&rel=0',
    description: 'Comprehensive overview of Quantum Key Distribution (QKD), photon polarization state encoding, BB84 protocol fundamentals, and secure quantum repeaters.'
  },
  {
    id: 'qkd-hardware',
    title: 'Quantum Key Distribution Physics & Hardware',
    channel: 'QuTech Media',
    views: '88,200 views',
    embedUrl: 'https://www.youtube.com/embed/1u_S2u1w6O8?autoplay=1&rel=0',
    description: 'Experimental photonics implementation, single-photon sources, beam splitters, and quantum noise estimation.'
  },
  {
    id: 'quantum-entanglement',
    title: 'Quantum Entanglement & Information Networks',
    channel: 'CYQT Lab Research',
    views: '54,110 views',
    embedUrl: 'https://www.youtube.com/embed/9lV-jTf00_s?autoplay=1&rel=0',
    description: 'Entangled photon pair distribution, E91 Bell inequality testing, and long-distance quantum network architectures.'
  }
];

export default function VideoPlayerModule({ onBack }) {
  const [activeVideo, setActiveVideo] = useState(quantumVideoPlaylist[0]);
  const [liked, setLiked] = useState(true);
  const iframeContainerRef = useRef(null);

  const handleFullscreen = () => {
    if (iframeContainerRef.current?.requestFullscreen) {
      iframeContainerRef.current.requestFullscreen();
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <BreadcrumbHeader onBack={onBack} title="Quantum Media & Video Player" />

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Video Stream Container */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div
              ref={iframeContainerRef}
              className="relative w-full h-[440px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm group"
            >
              <iframe
                key={activeVideo.id}
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />

              <button
                onClick={handleFullscreen}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white border border-slate-200 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-all cursor-pointer shadow-xs"
                title="Toggle Fullscreen"
              >
                <Maximize className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </button>
            </div>

            {/* Video Author & Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center">
                  <Tv className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">{activeVideo.channel}</h3>
                  <span className="text-xs text-slate-500">Quantum Networking Research Series • {activeVideo.views}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button className="px-3.5 py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors">
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
                <button
                  onClick={() => setLiked(!liked)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer border ${
                    liked
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} /> {liked ? 'Liked' : 'Like'}
                </button>
              </div>
            </div>

            {/* Video Description Box */}
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-3 shadow-xs">
              <h1 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Film className="w-4 h-4 text-slate-500" /> {activeVideo.title}
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeVideo.description}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-medium">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Verified Source
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> 256-Bit Encrypted Playback
                </span>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Quantum Video Library & Playlist */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="p-5 bg-white border border-slate-200/90 rounded-2xl space-y-4 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                  <Film className="w-4 h-4 text-slate-500" />
                  <span>Video Library</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{quantumVideoPlaylist.length} videos</span>
              </div>

              <div className="space-y-2.5">
                {quantumVideoPlaylist.map((vid) => {
                  const isActive = activeVideo.id === vid.id;
                  return (
                    <div
                      key={vid.id}
                      onClick={() => setActiveVideo(vid)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex gap-3 items-center group ${
                        isActive
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-slate-50 border-slate-200/80 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                        isActive ? 'bg-white/15 text-white' : 'bg-white border border-slate-200 text-slate-600 group-hover:text-slate-900'
                      }`}>
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className={`text-xs font-medium line-clamp-2 leading-snug ${isActive ? 'text-white' : 'text-slate-900'}`}>
                          {vid.title}
                        </h4>
                        <span className={`text-[11px] mt-0.5 block ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                          {vid.channel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
