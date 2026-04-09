import React, { useState } from 'react';
import { 
  LayoutGrid, 
  List, 
  Filter, 
  ArrowUpDown, 
  Clock, 
  Maximize2, 
  Play, 
  Info,
  MoreVertical,
  ChevronRight,
  Plus,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { MOCK_FOOTAGE } from '@/mockData';
import { Footage, ViewMode } from '@/types';
import SceneSetPanel from './SceneSetPanel';
import UploadFootageModal from './UploadFootageModal';

export default function FootageTab() {
  const [selectedFootage, setSelectedFootage] = useState<Footage | null>(null);
  const [footageList, setFootageList] = useState<Footage[]>(MOCK_FOOTAGE);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('All sources');
  const [typeFilter, setTypeFilter] = useState('All types');

  const handleUnlink = (id: string) => {
    setFootageList(prev => prev.filter(item => item.id !== id));
  };

  const filteredFootage = footageList.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.sceneTags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSource = sourceFilter === 'All sources' || item.source === sourceFilter;
    const matchesType = typeFilter === 'All types' || item.type === typeFilter;
    return matchesSearch && matchesSource && matchesType;
  });

  if (selectedFootage) {
    return <SceneSetPanel footage={selectedFootage} onBack={() => setSelectedFootage(null)} />;
  }

  return (
    <div className="flex flex-col">
      <div className="p-8 space-y-6">
          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold">Footage Management</h2>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                className="bg-[#0099FF] hover:bg-[#0088EE] text-white gap-2 h-9 font-bold"
                onClick={() => setIsUploadModalOpen(true)}
              >
                <Plus size={14} />
                Upload new footage
              </Button>
            </div>
          </div>

          {/* Sub Tabs */}
          <div className="flex items-center gap-8 border-b border-border">
            <SubTab label="Library" active />
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <Input 
                placeholder="Search footage name, tag..." 
                className="pl-8 h-9 text-xs bg-white border-border" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select 
              className="bg-white border border-border rounded px-3 py-1.5 text-xs outline-none h-9"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
            >
              <option>All sources</option>
              <option>Studio</option>
              <option>Taobao</option>
              <option>Douyin</option>
              <option>Kling AI</option>
              <option>Fiverr</option>
            </select>
            <select 
              className="bg-white border border-border rounded px-3 py-1.5 text-xs outline-none h-9"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option>All types</option>
              <option>Original</option>
              <option>Borrow</option>
            </select>
          </div>

          {/* Data Table */}
          <div className="bg-white border border-border rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1200px]">
                <thead>
                <tr className="bg-[#F8FAFC] border-b border-border">
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Footage Name</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Source</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Type</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Scene Tags</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Scene Sets</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Also Linked To</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    <div className="flex items-center gap-1">
                      Spent <ArrowUpDown size={10} />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    <div className="flex items-center gap-1">
                      ROAS <ArrowUpDown size={10} />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">CR</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">CTR</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody>
                {filteredFootage.slice(0, 10).map((item) => (
                  <tr 
                    key={item.id} 
                    className={`border-b border-border last:border-0 transition-colors ${item.needsTagging ? 'bg-[#FFFBEB]' : 'hover:bg-[#F8FAFC]'}`}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-10 rounded bg-muted overflow-hidden shrink-0 relative group/thumb cursor-pointer">
                          <img src={item.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity">
                            <Play size={14} className="text-white fill-current" />
                          </div>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{item.title}</p>
                          <p className={`text-[10px] truncate ${item.needsTagging ? 'text-[#92400E]' : 'text-muted-foreground'}`}>
                            {item.needsTagging ? 'Needs timecode tagging' : `Uploaded ${item.dateAdded}`}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getSourceColor(item.source)}`} />
                        <span className="text-xs">{item.source}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="outline" className={`text-[10px] font-bold px-1.5 h-5 border-none ${item.type === 'Original' ? 'bg-[#E0F2FE] text-[#0369A1]' : 'bg-[#FFEDD5] text-[#9A3412]'}`}>
                        {item.type}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {item.sceneTags.length > 0 ? (
                          item.sceneTags.map(tag => (
                            <Badge key={tag} variant="secondary" className="bg-muted text-muted-foreground text-[9px] font-medium h-4 px-1 border-none">
                              {tag}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-[10px] text-muted-foreground italic">No tags yet</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {item.sceneSets.length > 0 ? (
                        <button 
                          onClick={() => setSelectedFootage(item)}
                          className="text-xs font-bold text-[#0099FF] hover:underline"
                        >
                          {item.sceneSets.length}
                        </button>
                      ) : (
                        <span className="text-xs font-bold text-[#D97706] cursor-pointer" onClick={() => setSelectedFootage(item)}>+ Tag timecodes</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {item.alsoLinkedTo.length > 0 ? (
                          item.alsoLinkedTo.map(link => (
                            <Badge key={link} variant="outline" className="text-[9px] font-bold text-[#0099FF] border-[#0099FF]/20 bg-[#0099FF]/5 h-4 px-1">
                              {link}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-[10px] text-muted-foreground">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs font-medium">{item.spent || '$0.00'}</td>
                    <td className="px-4 py-4 text-xs font-medium">{item.roas?.toFixed(2) || '0.00'}</td>
                    <td className="px-4 py-4 text-xs font-medium">{item.cr || '0.00%'}</td>
                    <td className="px-4 py-4 text-xs font-medium">{item.ctr || '0.00%'}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3 text-[10px] font-bold">
                        <button className="text-[#0099FF] hover:underline" onClick={() => setSelectedFootage(item)}>Edit</button>
                        <button className="text-muted-foreground hover:underline" onClick={() => handleUnlink(item.id)}>Unlink</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <UploadFootageModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={(newFootage) => {
          // Handle upload logic if needed
          setIsUploadModalOpen(false);
        }}
      />
    </div>
  );
}

function SubTab({ label, active = false }: { label: string, active?: boolean }) {
  return (
    <div className={`
      px-1 py-3 text-xs font-bold cursor-pointer border-b-2 transition-colors whitespace-nowrap
      ${active ? 'border-[#0099FF] text-[#0099FF]' : 'border-transparent text-muted-foreground hover:text-foreground'}
    `}>
      {label}
    </div>
  );
}

function getSourceColor(source: string) {
  switch (source) {
    case 'Studio': return 'bg-[#22C55E]';
    case 'Taobao': return 'bg-[#F97316]';
    case 'Kling AI': return 'bg-[#8B5CF6]';
    case 'Douyin': return 'bg-[#F43F5E]';
    case 'Fiverr': return 'bg-[#F59E0B]';
    default: return 'bg-muted';
  }
}

