
import React, { useState, useEffect } from 'react';
import { Inheritor, ViewType, SiteConfig } from './types';
import { INITIAL_INHERITORS, DEFAULT_SITE_CONFIG } from './constants';
import { InheritorCard } from './components/InheritorCard';
import { InheritorDetail } from './components/InheritorDetail';
import { InheritorForm } from './components/InheritorForm';
import { SiteConfigForm } from './components/SiteConfigForm';
import { Button } from './components/Button';

const KuaishouLogo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center">
    <img 
      src="https://storage.googleapis.com/multimodal-toolkit/chat-attachments/91a13e54-4066-4177-8461-9f9392e213b3/input_file_0.png" 
      alt="快手公益基金会" 
      className={`h-10 w-auto object-contain transition-all duration-500 ${light ? 'brightness-0 invert opacity-90' : 'brightness-100'}`}
      style={{ minWidth: '180px' }}
    />
  </div>
);

const App: React.FC = () => {
  const [inheritors, setInheritors] = useState<Inheritor[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [currentView, setCurrentView] = useState<ViewType>('list');
  const [selectedInheritorId, setSelectedInheritorId] = useState<string | null>(null);
  const [editingInheritor, setEditingInheritor] = useState<Inheritor | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('ich_data_v2');
    if (savedData) setInheritors(JSON.parse(savedData));
    else setInheritors(INITIAL_INHERITORS);

    const savedConfig = localStorage.getItem('site_config_v2');
    if (savedConfig) setSiteConfig(JSON.parse(savedConfig));
  }, []);

  useEffect(() => {
    if (inheritors.length > 0) {
      localStorage.setItem('ich_data_v2', JSON.stringify(inheritors));
    }
  }, [inheritors]);

  const handleSaveInheritor = (data: Inheritor) => {
    const exists = inheritors.findIndex(i => i.id === data.id);
    let newList;
    if (exists !== -1) {
      newList = [...inheritors];
      newList[exists] = data;
    } else {
      newList = [data, ...inheritors];
    }
    setInheritors(newList);
    setEditingInheritor(null);
    setCurrentView('list');
  };

  const handleSaveSiteConfig = (config: SiteConfig) => {
    setSiteConfig(config);
    localStorage.setItem('site_config_v2', JSON.stringify(config));
    setCurrentView('list');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('确定要从档案库中移除这份记录吗？')) {
      setInheritors(inheritors.filter(i => i.id !== id));
      setCurrentView('list');
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify({ inheritors, siteConfig }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', '非遗档案库_全量备份.json');
    linkElement.click();
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#FF5000]/10 selection:text-[#FF5000]">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-2xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center cursor-pointer group" onClick={() => { setCurrentView('list'); setSelectedInheritorId(null); }}>
            <KuaishouLogo />
            <div className="hidden md:block h-8 w-px bg-gray-100 mx-8"></div>
            <div className="hidden lg:block">
              <h1 className="text-[13px] font-black text-gray-900 serif tracking-[0.2em] leading-none mb-1">{siteConfig.headerTitle}</h1>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">{siteConfig.headerSubtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
               <button className={`hover:text-[#FF5000] transition-all ${currentView === 'list' ? 'text-[#FF5000]' : ''}`} onClick={() => setCurrentView('list')}>馆藏概览</button>
               <button className="hover:text-[#FF5000] transition-all" onClick={exportData}>数据导出</button>
               <button className={`hover:text-[#FF5000] transition-all ${currentView === 'settings' ? 'text-[#FF5000]' : ''}`} onClick={() => setCurrentView('settings')}>设置</button>
            </nav>
            <div className="h-6 w-px bg-gray-100 hidden sm:block mx-2"></div>
            <Button onClick={() => { setEditingInheritor(null); setCurrentView('upload'); }} className="!bg-[#FF5000] !hover:bg-[#E64800] !py-2.5 !px-5 text-[11px] !rounded-xl shadow-lg shadow-orange-500/10">
               提交材料
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full bg-zen animate-page">
        {currentView === 'list' && (
          <div>
            <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-16 text-center lg:text-left">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#FF5000]/5 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5000]"></span>
                    <span className="text-[10px] font-black text-[#FF5000] uppercase tracking-widest">Digital Archive Project</span>
                  </div>
                  <h2 className="text-6xl md:text-7xl font-black text-gray-900 serif leading-[1.05]">
                    非遗传习学堂<br/>
                    <span className="text-gray-200">数字化档案库</span>
                  </h2>
                  <p className="text-xl text-gray-400 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    我们致力于通过数字化手段，完整记录并展示每一位非遗传承人的精湛技艺。目前已收录 <span className="text-gray-900 font-bold underline underline-offset-8 decoration-[#FF5000]/30">{inheritors.length}</span> 份珍贵档案。
                  </p>
                </div>
                <div className="hidden lg:flex justify-end gap-20">
                    <div className="space-y-2">
                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">收录指数</p>
                        <p className="text-5xl font-bold text-gray-900 serif">0{inheritors.length}</p>
                    </div>
                    <div className="space-y-2 border-l border-gray-100 pl-16">
                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">开放状态</p>
                        <p className="text-5xl font-bold text-[#FF5000] serif">正式上线</p>
                    </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-40">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {inheritors.map(i => (
                  <InheritorCard 
                    key={i.id} 
                    inheritor={i} 
                    onViewDetail={(id) => { setSelectedInheritorId(id); setCurrentView('detail'); }} 
                  />
                ))}
                
                <div 
                  className="group relative aspect-[4/5] rounded-[3rem] bg-white border border-gray-50 p-10 flex flex-col justify-between cursor-pointer hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-700"
                  onClick={() => { setEditingInheritor(null); setCurrentView('upload'); }}
                >
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-[#FF5000] group-hover:bg-[#FF5000] group-hover:text-white transition-all duration-500">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold serif text-gray-900">增补新成员</h3>
                        <p className="text-xs text-gray-400 leading-relaxed font-light">
                            欢迎更多传承人加入数字化存档计划，提交您的手艺故事。
                        </p>
                    </div>
                  </div>
                  <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Apply To Join</span>
                    <span className="text-[#FF5000] group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === 'detail' && selectedInheritorId && (
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
            <InheritorDetail 
              inheritor={inheritors.find(i => i.id === selectedInheritorId)!} 
              isAdmin={true} 
              onBack={() => setCurrentView('list')} 
              onEdit={(i) => { setEditingInheritor(i); setCurrentView('upload'); }}
              onDelete={handleDelete}
            />
          </div>
        )}

        {currentView === 'upload' && (
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
            <InheritorForm initialData={editingInheritor} onSave={handleSaveInheritor} onCancel={() => setCurrentView('list')} />
          </div>
        )}

        {currentView === 'settings' && (
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
            <SiteConfigForm config={siteConfig} onSave={handleSaveSiteConfig} onCancel={() => setCurrentView('list')} />
          </div>
        )}
      </main>

      <footer className="bg-[#050505] pt-32 pb-20 text-white relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-10 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 mb-24">
                <div className="md:col-span-5 space-y-12">
                    <KuaishouLogo light />
                    <p className="text-gray-600 text-sm font-light leading-relaxed max-w-sm">
                        {siteConfig.footerDescription}
                    </p>
                </div>
                <div className="md:col-span-7 grid grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-gray-800 uppercase tracking-[0.5em]">快速入口</h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li className="hover:text-[#FF5000] cursor-pointer transition-all duration-300" onClick={() => setCurrentView('upload')}>提交档案申请</li>
                            <li className="hover:text-[#FF5000] cursor-pointer transition-all duration-300" onClick={exportData}>下载离线数据</li>
                            <li className="hover:text-[#FF5000] cursor-pointer transition-all duration-300">加入志愿者团队</li>
                        </ul>
                    </div>
                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black text-gray-800 uppercase tracking-[0.5em]">关注我们</h4>
                        <div className="flex gap-10 items-center">
                            <div className="w-24 h-24 bg-white/5 p-1 rounded-xl border border-white/10 flex items-center justify-center">
                                <img 
                                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=http://weixin.qq.com/r/mp/5REQCG3ETTAyrSlr90T3&color=FFFFFF&bgcolor=000000" 
                                  alt="快手公益二维码" 
                                  className="w-full h-full opacity-40 hover:opacity-100 transition-opacity grayscale invert"
                                />
                            </div>
                            <p className="text-[10px] text-gray-700 leading-relaxed font-bold uppercase tracking-widest">
                                扫描二维码<br/>获取更多传承动态
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                <p className="text-[10px] text-gray-700 font-bold uppercase tracking-[0.2em]">© 2025 KUAISHOU CHARITY FOUNDATION. ALL HERITAGE STORIES PROTECTED.</p>
                <div className="flex gap-12">
                    <button className="text-[10px] text-gray-700 hover:text-white transition-colors uppercase tracking-widest font-black">Privacy</button>
                    <button className="text-[10px] text-gray-700 hover:text-white transition-colors uppercase tracking-widest font-black">Terms</button>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
