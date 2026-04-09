import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Search, 
  Cloud, 
  HardDrive,
  Play
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MOCK_FOOTAGE } from '@/mockData';
import { Footage } from '@/types';

interface UploadFootageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (footage: any) => void;
}

export default function UploadFootageModal({ isOpen, onClose, onUpload }: UploadFootageModalProps) {
  const [type, setType] = useState<'Original' | 'Borrow'>('Original');
  const [source, setSource] = useState<string>('Studio');
  const [searchQuery, setSearchQuery] = useState('');
  const [productFilter, setProductFilter] = useState('All Products');
  const [sourceFilter, setSourceFilter] = useState('All Sources');
  const [urlInput, setUrlInput] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  const sources = ['Studio', 'Taobao', 'Douyin', 'Kling AI', 'Fiverr'];
  const products = ['All Products', 'AiryStretch', 'RosyCurve 3.0', 'ShapeCloudy4'];
  const sourceOptions = ['All Sources', ...sources];

  const filteredBorrowFootage = MOCK_FOOTAGE.filter(f => {
    const matchesSearch = f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         f.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProduct = productFilter === 'All Products' || f.alsoLinkedTo.includes(productFilter);
    const matchesSource = sourceFilter === 'All Sources' || f.source === sourceFilter;
    return matchesSearch && matchesProduct && matchesSource;
  });

  const handleDownload = () => {
    if (!urlInput) return;
    setIsDownloading(true);
    // Simulate download
    setTimeout(() => {
      setIsDownloading(false);
      setUrlInput('');
      onUpload({ title: 'Downloaded Video', source });
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-none shadow-2xl">
        <div className="p-6 space-y-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Add footage</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Lưu vào global repository, sau đó link vào product.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Type Selection */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Type</p>
              <div className="flex p-1 bg-muted rounded-lg w-fit">
                <button
                  onClick={() => setType('Original')}
                  className={`px-6 py-1.5 text-xs font-bold rounded-md transition-all ${
                    type === 'Original' 
                      ? 'bg-[#0099FF] text-white shadow-sm' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Original
                </button>
                <button
                  onClick={() => setType('Borrow')}
                  className={`px-6 py-1.5 text-xs font-bold rounded-md transition-all ${
                    type === 'Borrow' 
                      ? 'bg-[#0099FF] text-white shadow-sm' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Borrow
                </button>
              </div>
            </div>

            {type === 'Original' ? (
              <>
                {/* Source Selection */}
                <div className="space-y-3">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Source</p>
                  <div className="flex flex-wrap gap-2">
                    {sources.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSource(s)}
                        className={`px-4 py-2 text-xs font-bold rounded-md border transition-all ${
                          source === s 
                            ? 'bg-[#0099FF] text-white border-[#0099FF]' 
                            : 'bg-white border-border text-muted-foreground hover:border-[#0099FF] hover:text-[#0099FF]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* URL Download Option for Taobao/Douyin */}
                {(source === 'Taobao' || source === 'Douyin') && (
                  <div className="space-y-3 p-4 bg-[#0099FF]/5 rounded-xl border border-[#0099FF]/20">
                    <p className="text-[10px] font-bold text-[#0099FF] uppercase tracking-wider">Download from URL</p>
                    <div className="flex gap-2">
                      <Input 
                        placeholder={`Paste ${source} video link here...`} 
                        className="h-10 text-xs bg-white border-border"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                      />
                      <Button 
                        onClick={handleDownload}
                        disabled={!urlInput || isDownloading}
                        className="bg-[#0099FF] hover:bg-[#0088EE] text-white h-10 px-4 text-xs font-bold shrink-0"
                      >
                        {isDownloading ? 'Downloading...' : 'Download'}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Upload Area */}
                <div className="space-y-3">
                  <div className="border-2 border-dashed border-border rounded-xl p-10 flex flex-col items-center justify-center gap-4 bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0099FF] group-hover:scale-110 transition-transform">
                      <Upload size={24} />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold">Drag & drop or click to browse</p>
                      <p className="text-xs text-muted-foreground mt-1">MP4, MOV · max 2GB</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center gap-6">
                    <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-[#0099FF] transition-colors">
                      <HardDrive size={14} />
                      From device
                    </button>
                    <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-[#0099FF] transition-colors">
                      <Cloud size={14} />
                      From Drive
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Borrow Selection (Search) */
              <div className="space-y-4">
                <div className="flex flex-col gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                    <Input 
                      placeholder="Search footage from system..." 
                      className="pl-10 h-11 bg-muted/50 border-none"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <select 
                      value={productFilter}
                      onChange={(e) => setProductFilter(e.target.value)}
                      className="flex-1 h-9 bg-white border border-border rounded-md px-2 text-[11px] font-medium outline-none focus:border-[#0099FF]"
                    >
                      {products.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <select 
                      value={sourceFilter}
                      onChange={(e) => setSourceFilter(e.target.value)}
                      className="flex-1 h-9 bg-white border border-border rounded-md px-2 text-[11px] font-medium outline-none focus:border-[#0099FF]"
                    >
                      {sourceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                
                <div className="max-h-[250px] overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                  {filteredBorrowFootage.map((f) => (
                    <div 
                      key={f.id} 
                      className="flex items-center gap-3 p-2 rounded-lg border border-border hover:border-[#0099FF] hover:bg-[#0099FF]/5 cursor-pointer transition-all group"
                    >
                      <div className="w-16 h-10 rounded bg-muted overflow-hidden shrink-0 relative">
                        <img src={f.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play size={12} className="text-white fill-current" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate">{f.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-muted-foreground">{f.source}</span>
                          <span className="text-[10px] text-muted-foreground">•</span>
                          <span className="text-[10px] text-muted-foreground">{f.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredBorrowFootage.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground text-xs italic">
                      No footage found matching your search.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="p-6 bg-[#F8FAFC] border-t border-border flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onClose} className="h-10 px-6 font-bold border-border">
            Cancel
          </Button>
          <Button className="h-10 px-6 font-bold bg-[#0099FF] hover:bg-[#0088EE] text-white">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
