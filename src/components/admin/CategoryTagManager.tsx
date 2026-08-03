import React, { useState } from 'react';
import { Plus, Trash2, FolderTree, Tag, Sparkles } from 'lucide-react';
import { CategoryItem, TagItem } from '../../types';
import { 
  getStoredCategories, saveStoredCategories, 
  getStoredTags, saveStoredTags 
} from '../../lib/dataStore';

interface CategoryTagManagerProps {
  categories: CategoryItem[];
  setCategories: React.Dispatch<React.SetStateAction<CategoryItem[]>>;
  tags: TagItem[];
  setTags: React.Dispatch<React.SetStateAction<TagItem[]>>;
}

export default function CategoryTagManager({
  categories,
  setCategories,
  tags,
  setTags
}: CategoryTagManagerProps) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#FD7192');

  const [deleteTarget, setDeleteTarget] = useState<{ id: string; type: 'category' | 'tag' } | null>(null);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const created: CategoryItem = {
      id: `cat-${Date.now()}`,
      name: newCatName.trim(),
      type: 'resource',
      description: newCatDesc.trim() || '自訂內容分類'
    };

    const updated = [...categories, created];
    setCategories(updated);
    saveStoredCategories(updated);
    setNewCatName('');
    setNewCatDesc('');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'category') {
      const updated = categories.filter(c => c.id !== deleteTarget.id);
      setCategories(updated);
      saveStoredCategories(updated);
    } else {
      const updated = tags.filter(t => t.id !== deleteTarget.id);
      setTags(updated);
      saveStoredTags(updated);
    }
    setDeleteTarget(null);
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagName.trim()) return;

    const created: TagItem = {
      id: `tag-${Date.now()}`,
      name: newTagName.trim(),
      color: newTagColor
    };

    const updated = [...tags, created];
    setTags(updated);
    saveStoredTags(updated);
    setNewTagName('');
  };

  const handleDeleteTag = (id: string) => {
    if (window.confirm('確定要刪除此 Tag 嗎？')) {
      const updated = tags.filter(t => t.id !== id);
      setTags(updated);
      saveStoredTags(updated);
    }
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="p-5 bg-white rounded-2xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]">
        <h2 className="text-base font-black text-[#222222]">分類與 Tag 標籤管理中心</h2>
        <p className="text-xs text-gray-500 font-medium">維護全站活動、文章與學習資源使用的分類結構與常用關鍵字標籤</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CATEGORIES SECTION */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7E7E7]">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2">
              <FolderTree size={16} className="text-[#FD7192]" /> 分類列表 (Categories)
            </h3>
            <span className="text-xs font-bold text-gray-400">共 {categories.length} 個分類</span>
          </div>

          <form onSubmit={handleAddCategory} className="space-y-3 bg-[#FAFDFD] p-4 rounded-xl border border-[#E7E7E7]">
            <div className="text-xs font-bold text-[#222222]">＋ 新增分類</div>
            <input
              type="text"
              required
              placeholder="分類名稱 (e.g. Canva與簡報)"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              className="w-full px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
            />
            <input
              type="text"
              placeholder="分類說明 (可選)"
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
              className="w-full px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
            />
            <button
              type="submit"
              className="w-full py-2 bg-[#222222] text-white text-xs font-extrabold rounded-xl"
            >
              新增分類
            </button>
          </form>

          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c.id} className="p-3 bg-[#FAFDFD] rounded-xl border border-[#E7E7E7] flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-xs text-[#222222]">{c.name}</div>
                  <div className="text-[11px] text-gray-400">{c.description}</div>
                </div>
                <button
                  onClick={() => setDeleteTarget({ id: c.id, type: 'category' })}
                  title="刪除分類"
                  className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* TAGS SECTION */}
        <div className="bg-white p-6 rounded-2xl border border-[#E7E7E7] space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7E7E7]">
            <h3 className="text-sm font-black text-[#222222] flex items-center gap-2">
              <Tag size={16} className="text-[#64EEEF]" /> Tag 標籤列表 (Tags)
            </h3>
            <span className="text-xs font-bold text-gray-400">共 {tags.length} 個標籤</span>
          </div>

          <form onSubmit={handleAddTag} className="space-y-3 bg-[#FAFDFD] p-4 rounded-xl border border-[#E7E7E7]">
            <div className="text-xs font-bold text-[#222222]">＋ 新增 Tag 標籤</div>
            <div className="flex gap-2">
              <input
                type="text"
                required
                placeholder="標籤名稱 (e.g. #簡報技巧)"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-[#E7E7E7] rounded-xl text-xs"
              />
              <input
                type="color"
                value={newTagColor}
                onChange={(e) => setNewTagColor(e.target.value)}
                className="w-10 h-8 rounded-xl border border-[#E7E7E7] cursor-pointer"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-[#FD7192] text-white text-xs font-extrabold rounded-xl border border-[#222222]"
            >
              新增 Tag
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t.id}
                className="px-3 py-1 bg-white border border-[#222222] text-[#222222] text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs"
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color || '#FD7192' }}></span>
                #{t.name}
                <button
                  onClick={() => setDeleteTarget({ id: t.id, type: 'tag' })}
                  title="刪除標籤"
                  className="text-gray-400 hover:text-rose-600 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 border-2 border-[#222222] shadow-[6px_6px_0_#222222] space-y-4 text-center">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl border border-rose-300 flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="text-base font-black text-[#222222]">
                {deleteTarget.type === 'category' ? '確定要刪除此分類嗎？' : '確定要刪除此 Tag 標籤嗎？'}
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-1">此操作無法復原，確認刪除？</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-extrabold rounded-xl border border-gray-300"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold rounded-xl border border-[#222222] shadow-xs"
              >
                確定刪除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
