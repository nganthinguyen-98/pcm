import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  FileText, 
  ArrowUpDown, 
  Edit2, 
  Trash2,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MOCK_ADS, MOCK_NAV_SCRIPTS } from '@/mockData';
import { AdMedia, NavScript } from '@/types';
import NavScriptDetails from './NavScriptDetails';

export default function FacebookAdsTab() {
  const [selectedScript, setSelectedScript] = useState<NavScript | null>(null);

  if (selectedScript) {
    return <NavScriptDetails script={selectedScript} onBack={() => setSelectedScript(null)} />;
  }

  return (
    <div className="flex flex-col">
      <div className="p-8 space-y-6">
        {/* Sub Tabs */}
        <div className="flex items-center gap-8 border-b border-border">
          <SubTab label="Media" active />
          <SubTab label="Thumbnails" />
          <SubTab label="AdTexts" />
          <SubTab label="Assignees" />
          <SubTab label="Scripts" />
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Enter Version Name / DMCA Note / Release Note" 
              className="pl-10 h-10 bg-white border-border text-sm"
            />
          </div>
          <Button className="bg-[#0099FF] hover:bg-[#0088EE] text-white gap-2 h-10">
            Add a new media
          </Button>
        </div>

        {/* Data Table */}
        <div className="bg-white border border-border rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead>
              <tr className="bg-[#F8FAFC] border-b border-border">
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Version</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Media</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">DMCA Note</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Release Note</th>
                <th className="px-4 py-4 text-[11px] font-bold text-[#0099FF] uppercase tracking-wider">Nav Script</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    Spent <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    ROAS <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">CPM</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">CTR</th>
                <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">CR</th>
                <th className="px-4 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ADS.map((ad) => (
                <tr key={ad.id} className="border-b border-border last:border-0 hover:bg-[#F8FAFC] transition-colors">
                  <td className="px-4 py-4 text-xs font-medium">{ad.version}</td>
                  <td className="px-4 py-4">
                    <div className="w-12 h-12 rounded bg-muted overflow-hidden border border-border">
                      <img src={ad.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs text-muted-foreground">{ad.dmcaNote}</td>
                  <td className="px-4 py-4 text-xs text-muted-foreground">{ad.releaseNote}</td>
                  <td className="px-4 py-4">
                    <button 
                      onClick={() => {
                        const script = MOCK_NAV_SCRIPTS.find(s => s.id === ad.navScriptId);
                        if (script) setSelectedScript(script);
                      }}
                      className="flex items-center gap-2 text-xs font-bold text-[#0099FF] hover:underline"
                    >
                      <FileText size={14} />
                      {ad.version}
                    </button>
                  </td>
                  <td className="px-4 py-4 text-xs font-medium">{ad.spent}</td>
                  <td className="px-4 py-4 text-xs font-medium">{ad.roas.toFixed(2)}</td>
                  <td className="px-4 py-4 text-xs font-medium">{ad.cpm}</td>
                  <td className="px-4 py-4 text-xs font-medium">{ad.ctr}</td>
                  <td className="px-4 py-4 text-xs font-medium">{ad.cr}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <button className="text-[#0099FF] text-xs font-bold hover:underline">Details</button>
                      <button className="text-[#0099FF] text-xs font-bold hover:underline">Edit</button>
                      {ad.version === 'V 2.0.2' && (
                        <div className="flex items-center gap-2">
                           <Button variant="outline" size="sm" className="h-8 px-3 text-xs gap-1 border-border">
                            <Edit2 size={12} /> Edit
                          </Button>
                          <Button variant="outline" size="icon" className="h-8 w-8 border-border text-muted-foreground">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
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
