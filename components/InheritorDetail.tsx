
import React from 'react';
import { Inheritor } from '../types';
import { Button } from './Button';

interface InheritorDetailProps {
  inheritor: Inheritor;
  isAdmin: boolean; // 保持接口兼容性，但在逻辑中作为 true 处理
  onBack: () => void;
  onEdit: (inheritor: Inheritor) => void;
  onDelete: (id: string) => void;
}

export const InheritorDetail: React.FC<InheritorDetailProps> = ({ inheritor, onBack, onEdit, onDelete }) => {
  return (
    <div className="max-w-6xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* 顶部导航 */}
      <div className="flex justify-between items-center mb-16">
        <button 
          onClick={onBack}
          className="group flex items-center gap-4 text-sm font-semibold text-gray-400 hover:text-[#C04851] transition-colors"
        >
          <span className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#C04851] transition-all">←</span>
          返回馆藏
        </button>
        
        {/* 开放编辑按钮给所有人 */}
        <div className="flex gap-4">
            <Button variant="ghost" onClick={() => onEdit(inheritor)} className="text-[#FF5000] hover:bg-orange-50">修正资料</Button>
            <Button variant="outline" className="text-xs px-4 border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500" onClick={() => onDelete(inheritor.id)}>移除档案</Button>
        </div>
      </div>

      {/* 核心人物档案卡 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-center">
        <div className="lg:col-span-5 relative">
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                <img src={inheritor.avatar} className="w-full h-full object-cover" alt={inheritor.name} />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[3rem]"></div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#C04851]/5 rounded-full blur-3xl -z-10"></div>
        </div>

        <div className="lg:col-span-7 space-y-10">
            <div>
                <span className="text-xs font-black text-[#FF5000] uppercase tracking-[0.5em] mb-4 block">National Heritage Master</span>
                <h1 className="text-6xl md:text-8xl font-black serif text-gray-900 leading-tight mb-6">{inheritor.name}</h1>
                <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed serif italic">
                    {inheritor.skillAndLevel}
                </p>
            </div>

            <div className="grid grid-cols-1 gap-10 pt-10 border-t border-gray-100">
                <div className="space-y-2">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">联系方式</p>
                    <p className="text-lg font-semibold text-gray-800 tracking-tighter">{inheritor.contact}</p>
                </div>
            </div>
        </div>
      </div>

      {/* 经历部分 */}
      <div className="mb-40">
        <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3">
                <h2 className="text-4xl font-bold serif sticky top-32">艺术历程<br/><span className="text-[#FF5000]">Biography</span></h2>
            </div>
            <div className="md:w-2/3 space-y-16">
                {inheritor.bio.experience.map((exp, i) => (
                    <div key={i} className="relative pl-12 group">
                        <div className="absolute left-0 top-0 w-px h-full bg-gray-100 group-hover:bg-[#FF5000] transition-colors"></div>
                        <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-white border-2 border-gray-200 group-hover:border-[#FF5000] transition-all"></div>
                        <p className="text-xl text-gray-600 leading-[1.8] font-light">{exp}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 新媒体IP模块 */}
      {inheritor.mediaIP && (
        <div className="mb-40 px-8 py-16 bg-[#FF5000]/5 rounded-[4rem] border border-[#FF5000]/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 grayscale pointer-events-none">
                <img 
                    src="https://storage.googleapis.com/multimodal-toolkit/chat-attachments/91a13e54-4066-4177-8461-9f9392e213b3/input_file_0.png" 
                    className="w-48 h-auto" 
                    alt="Kuaishou"
                />
            </div>
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/3 space-y-6">
                    <div>
                        <span className="px-3 py-1 bg-[#FF5000] text-white text-[10px] font-black rounded-full uppercase tracking-widest mb-4 inline-block">Digital IP</span>
                        <h2 className="text-4xl font-black serif text-gray-900">数字化传播力</h2>
                    </div>
                    <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-[#FF5000]/10 flex items-center justify-center text-[#FF5000] text-xl font-black">
                                {inheritor.mediaIP.platform === '快手' ? 'K' : inheritor.mediaIP.platform.charAt(0)}
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">@{inheritor.mediaIP.platform}</p>
                                <p className="text-xl font-bold text-gray-900 truncate">{inheritor.mediaIP.handle}</p>
                            </div>
                        </div>
                        <div className="border-t border-gray-50 pt-6 space-y-4">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">粉丝规模</p>
                                <p className="text-4xl font-black text-[#FF5000] tracking-tighter">{inheritor.mediaIP.followers}</p>
                            </div>
                            {inheritor.mediaIP.profileUrl && (
                                <a 
                                    href={inheritor.mediaIP.profileUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-[#FF5000] text-white py-3 rounded-xl text-xs font-black tracking-widest uppercase hover:bg-[#E64800] transition-colors shadow-lg shadow-orange-500/20"
                                >
                                    进入{inheritor.mediaIP.platform}主页
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="lg:w-2/3 space-y-10">
                    <div>
                        <p className="text-[10px] font-black text-[#FF5000] uppercase tracking-[0.4em] mb-4">Content Direction</p>
                        <p className="text-2xl text-gray-800 leading-relaxed font-light serif italic">
                            “ {inheritor.mediaIP.description} ”
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {inheritor.mediaIP.highlights.map((highlight, i) => (
                            <div key={i} className="p-6 bg-white/50 backdrop-blur rounded-2xl border border-white/80 shadow-sm flex items-center gap-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5000]"></div>
                                <p className="text-sm font-bold text-gray-700 leading-tight">{highlight}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* 作品展示 */}
      <div className="space-y-32">
        <div className="text-center space-y-4">
            <p className="text-[#C5A059] font-black text-[10px] uppercase tracking-[0.6em]">The Masterpiece Gallery</p>
            <h2 className="text-5xl font-black serif">匠心造物 · 传世经典</h2>
        </div>

        <div className="space-y-40">
            {inheritor.works.map((work, idx) => (
                <div key={work.id} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center`}>
                    <div className="lg:w-3/5 group">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-gray-100 aspect-[16/10]">
                            {work.videoUrl ? (
                                <video 
                                  src={work.videoUrl} 
                                  className="w-full h-full object-cover" 
                                  controls 
                                  poster={work.images[0]} 
                                />
                            ) : (
                                <img src={work.images[0]} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                            )}
                        </div>
                        {work.images.length > 1 && (
                            <div className="mt-8 flex gap-4 overflow-x-auto no-scrollbar py-2">
                                {work.images.map((img, i) => (
                                    <div key={i} className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 cursor-pointer border-2 border-transparent hover:border-[#C04851] transition-all">
                                        <img src={img} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    
                    <div className="lg:w-2/5 space-y-8">
                        <div>
                            <span className="text-[#FF5000] font-bold serif italic text-3xl mb-4 block">0{idx + 1}</span>
                            <h3 className="text-4xl font-bold serif text-gray-900 mb-2">{work.name}</h3>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{work.technique}</p>
                        </div>
                        
                        <div className="space-y-6 text-gray-500 leading-relaxed text-lg font-light">
                            <p className="italic underline decoration-[#C5A059]/30 underline-offset-8">“ {work.concept} ”</p>
                            <div className="grid grid-cols-2 gap-6 text-sm">
                                <div className="border-l-2 border-gray-100 pl-4 py-1">
                                    <span className="block text-[10px] uppercase font-bold text-gray-400 mb-1">制作周期</span>
                                    <span className="font-semibold text-gray-800">{work.cycle}</span>
                                </div>
                                <div className="border-l-2 border-gray-100 pl-4 py-1">
                                    <span className="block text-[10px] uppercase font-bold text-gray-400 mb-1">市场估价</span>
                                    <span className="font-bold text-[#FF5000]">¥{work.price}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
