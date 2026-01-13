
import React, { useState } from 'react';
import { SiteConfig } from '../types';
import { Button } from './Button';

interface SiteConfigFormProps {
  config: SiteConfig;
  onSave: (config: SiteConfig) => void;
  onCancel: () => void;
}

export const SiteConfigForm: React.FC<SiteConfigFormProps> = ({ config, onSave, onCancel }) => {
  const [headerTitle, setHeaderTitle] = useState(config.headerTitle);
  const [headerSubtitle, setHeaderSubtitle] = useState(config.headerSubtitle);
  const [footerTitle, setFooterTitle] = useState(config.footerTitle);
  const [footerDescription, setFooterDescription] = useState(config.footerDescription);
  const [footerTags, setFooterTags] = useState(config.footerTags.join(', '));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      headerTitle,
      headerSubtitle,
      footerTitle,
      footerDescription,
      footerTags: footerTags.split(',').map(s => s.trim()).filter(Boolean)
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8 mb-12 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-8 border-l-4 border-[#C04851] pl-4">
        <h2 className="text-2xl font-bold text-gray-800 serif">设置站点信息</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 transition-colors">✕</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-sm font-black text-[#C04851] uppercase tracking-widest">页首设置 (Header)</h3>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">站点标题</label>
              <input 
                value={headerTitle} 
                onChange={e => setHeaderTitle(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#C04851]/20 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">站点副标题 (英文/拼音)</label>
              <input 
                value={headerSubtitle} 
                onChange={e => setHeaderSubtitle(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#C04851]/20 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-sm font-black text-[#C04851] uppercase tracking-widest">页尾设置 (Footer)</h3>
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">页尾标题</label>
              <input 
                value={footerTitle} 
                onChange={e => setFooterTitle(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#C04851]/20 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">宣传语 / 简介</label>
              <textarea 
                rows={3}
                value={footerDescription} 
                onChange={e => setFooterDescription(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#C04851]/20 outline-none resize-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">页尾标签 (用英文逗号分隔)</label>
              <input 
                value={footerTags} 
                onChange={e => setFooterTags(e.target.value)} 
                className="w-full px-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#C04851]/20 outline-none"
                placeholder="标签1, 标签2, 标签3"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-6 justify-end">
          <Button variant="outline" type="button" onClick={onCancel}>取消</Button>
          <Button type="submit">保存站点设置</Button>
        </div>
      </form>
    </div>
  );
};
