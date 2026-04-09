import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Edit2, 
  ChevronRight,
  ExternalLink,
  Play,
  Plus,
  X,
  Search,
  Check,
  Save,
  Copy,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { NavScript, NavScriptScene, FootageSceneRef } from '@/types';
import { MOCK_FOOTAGE } from '@/mockData';

interface NavScriptDetailsProps {
  script: NavScript;
  onBack: () => void;
}

export default function NavScriptDetails({ script: initialScript, onBack }: NavScriptDetailsProps) {
  const [script, setScript] = useState<NavScript>(initialScript);
  const [isEditing, setIsEditing] = useState(false);
  const [shotProductFilter, setShotProductFilter] = useState('All Products');
  const [shotSourceFilter, setShotSourceFilter] = useState('All Sources');

  const products = ['All Products', 'AiryStretch', 'RosyCurve 3.0', 'ShapeCloudy4'];
  const sources = ['All Sources', 'Studio', 'Taobao', 'Douyin', 'Kling AI', 'Fiverr'];

  // Flatten all scenes from all footage for search
  const allAvailableScenes = useMemo(() => {
    const scenes: FootageSceneRef[] = [];
    MOCK_FOOTAGE.forEach(footage => {
      footage.sceneSets.forEach(set => {
        set.scenes.forEach(scene => {
          scenes.push({
            footageId: footage.id,
            footageName: footage.title,
            sceneId: scene.id,
            sceneName: scene.name,
            startTime: scene.startTime,
            endTime: scene.endTime,
            thumbnail: footage.thumbnail
          });
        });
      });
    });
    return scenes;
  }, []);

  const handleUpdateScene = (sceneId: string, updates: Partial<NavScriptScene>) => {
    setScript(prev => ({
      ...prev,
      scenes: prev.scenes.map(s => s.id === sceneId ? { ...s, ...updates } : s)
    }));
  };

  const handleDuplicateScene = (sceneId: string) => {
    const sceneIndex = script.scenes.findIndex(s => s.id === sceneId);
    if (sceneIndex === -1) return;
    
    const sceneToDuplicate = script.scenes[sceneIndex];
    const newScene: NavScriptScene = {
      ...sceneToDuplicate,
      id: `scene-${Date.now()}`,
      sceneNumber: script.scenes.length + 1
    };
    
    const newScenes = [...script.scenes];
    newScenes.splice(sceneIndex + 1, 0, newScene);
    
    // Re-number scenes
    const renumberedScenes = newScenes.map((s, idx) => ({
      ...s,
      sceneNumber: idx + 1
    }));
    
    setScript(prev => ({ ...prev, scenes: renumberedScenes }));
  };

  const handleAddNewScene = (afterSceneId: string) => {
    const sceneIndex = script.scenes.findIndex(s => s.id === afterSceneId);
    if (sceneIndex === -1) return;
    
    const newScene: NavScriptScene = {
      id: `scene-${Date.now()}`,
      sceneNumber: script.scenes.length + 1,
      textOverlay: '',
      effects: '',
      voiceOver: '',
      footageScenes: [],
      color: 'Any',
      notes: ''
    };
    
    const newScenes = [...script.scenes];
    newScenes.splice(sceneIndex + 1, 0, newScene);
    
    // Re-number scenes
    const renumberedScenes = newScenes.map((s, idx) => ({
      ...s,
      sceneNumber: idx + 1
    }));
    
    setScript(prev => ({ ...prev, scenes: renumberedScenes }));
  };

  const handleDeleteScene = (sceneId: string) => {
    if (script.scenes.length <= 1) return;
    
    const newScenes = script.scenes.filter(s => s.id !== sceneId);
    
    // Re-number scenes
    const renumberedScenes = newScenes.map((s, idx) => ({
      ...s,
      sceneNumber: idx + 1
    }));
    
    setScript(prev => ({ ...prev, scenes: renumberedScenes }));
  };

  const handleAddFootageScene = (sceneId: string, footageScene: FootageSceneRef) => {
    const scene = script.scenes.find(s => s.id === sceneId);
    if (!scene) return;
    
    handleUpdateScene(sceneId, {
      footageScenes: [...scene.footageScenes, footageScene]
    });
  };

  const handleRemoveFootageScene = (sceneId: string, footageSceneId: string) => {
    const scene = script.scenes.find(s => s.id === sceneId);
    if (!scene) return;

    handleUpdateScene(sceneId, {
      footageScenes: scene.footageScenes.filter(fs => fs.sceneId !== footageSceneId)
    });
  };

  return (
    <div className="flex flex-col bg-[#F8FAFC] min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-border px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onBack}
            className="h-9 px-3 gap-2 border-border text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to Media
          </Button>
          <div className="flex items-center gap-3">
            <FileText size={20} className="text-[#0099FF]" />
            <h2 className="text-lg font-bold">
              NAV Script: <span className="text-[#0099FF]">{script.version}</span>
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isEditing ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)} className="h-9 px-4">
                Cancel
              </Button>
              <Button size="sm" onClick={() => setIsEditing(false)} className="h-9 px-4 gap-2 bg-[#0099FF] hover:bg-[#0088EE] text-white">
                <Save size={14} />
                Save Script
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="h-9 px-4 gap-2 border-border font-bold">
              <Edit2 size={14} />
              Edit Script
            </Button>
          )}
        </div>
      </div>

      {/* Content Table */}
      <div className="p-8">
        <div className="bg-white border border-border rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1400px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-border">
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-16">Scene</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Text (Overlay)</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Effects</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Voice Over / BGM</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider min-w-[250px]">Footage shot</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Color</th>
                  <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Notes</th>
                  {isEditing && <th className="px-4 py-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider w-32 text-right">Actions</th>}
                </tr>
            </thead>
            <tbody>
              {script.scenes.map((scene) => (
                <tr key={scene.id} className="border-b border-border last:border-0 hover:bg-[#F8FAFC]/50 transition-colors">
                  <td className="px-4 py-6 align-top">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                      {scene.sceneNumber}
                    </div>
                  </td>
                  <td className="px-4 py-6 text-xs italic font-medium max-w-[200px] align-top">
                    {isEditing ? (
                      <Textarea 
                        value={scene.textOverlay}
                        onChange={(e) => handleUpdateScene(scene.id, { textOverlay: e.target.value })}
                        className="text-xs italic min-h-[80px] bg-white"
                      />
                    ) : (
                      scene.textOverlay
                    )}
                  </td>
                  <td className="px-4 py-6 text-xs text-muted-foreground max-w-[200px] align-top">
                    {isEditing ? (
                      <Textarea 
                        value={scene.effects}
                        onChange={(e) => handleUpdateScene(scene.id, { effects: e.target.value })}
                        className="text-xs min-h-[80px] bg-white"
                      />
                    ) : (
                      scene.effects
                    )}
                  </td>
                  <td className="px-4 py-6 text-xs text-muted-foreground max-w-[250px] align-top">
                    {isEditing ? (
                      <Textarea 
                        value={scene.voiceOver}
                        onChange={(e) => handleUpdateScene(scene.id, { voiceOver: e.target.value })}
                        className="text-xs min-h-[80px] bg-white"
                      />
                    ) : (
                      scene.voiceOver
                    )}
                  </td>
                  <td className="px-4 py-6 align-top">
                    <div className="space-y-3">
                      {scene.footageScenes.map((fs) => (
                        <div key={fs.sceneId} className="flex flex-col gap-1.5 p-2 rounded border border-border bg-white group relative">
                          <div className="flex gap-2">
                            <div className="w-16 h-10 rounded bg-muted overflow-hidden shrink-0 relative group/thumb">
                              {fs.thumbnail ? (
                                <img src={fs.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-muted">
                                  <Play size={12} className="text-muted-foreground" />
                                </div>
                              )}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                                <Play size={12} className="text-white fill-current" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-[#0099FF] truncate max-w-[100px]">{fs.footageName}</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[10px] font-mono font-bold text-muted-foreground">{fs.startTime} - {fs.endTime}</span>
                                  {isEditing && (
                                    <button 
                                      onClick={() => handleRemoveFootageScene(scene.id, fs.sceneId)}
                                      className="text-destructive hover:text-destructive/80"
                                    >
                                      <X size={12} />
                                    </button>
                                  )}
                                </div>
                              </div>
                              <p className="text-[10px] text-muted-foreground italic truncate">{fs.sceneName}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {isEditing && (
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" size="sm" className="w-full h-8 border-dashed text-[10px] gap-1">
                              <Plus size={12} /> Add Footage Shot
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="p-0 w-[300px]" align="start">
                            <div className="p-2 border-b border-border bg-[#F8FAFC] space-y-2">
                              <div className="flex gap-2">
                                <select 
                                  value={shotProductFilter}
                                  onChange={(e) => setShotProductFilter(e.target.value)}
                                  className="flex-1 h-8 bg-white border border-border rounded px-2 text-[10px] font-medium outline-none focus:border-[#0099FF]"
                                >
                                  {products.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                                <select 
                                  value={shotSourceFilter}
                                  onChange={(e) => setShotSourceFilter(e.target.value)}
                                  className="flex-1 h-8 bg-white border border-border rounded px-2 text-[10px] font-medium outline-none focus:border-[#0099FF]"
                                >
                                  {sources.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                              </div>
                            </div>
                            <Command>
                              <CommandInput placeholder="Search footage shot..." />
                              <CommandList>
                                <CommandEmpty>No shot found.</CommandEmpty>
                                <CommandGroup>
                                  {allAvailableScenes
                                    .filter(fs => {
                                      const footage = MOCK_FOOTAGE.find(f => f.id === fs.footageId);
                                      const matchesProduct = shotProductFilter === 'All Products' || (footage?.alsoLinkedTo.includes(shotProductFilter));
                                      const matchesSource = shotSourceFilter === 'All Sources' || footage?.source === shotSourceFilter;
                                      return matchesProduct && matchesSource;
                                    })
                                    .map((fs) => (
                                      <CommandItem
                                      key={fs.sceneId}
                                      value={`${fs.footageName} ${fs.sceneName}`}
                                      onSelect={() => handleAddFootageScene(scene.id, fs)}
                                      className="flex flex-col items-start gap-1 py-2"
                                    >
                                      <div className="flex items-center justify-between w-full">
                                        <span className="font-bold text-[10px] text-[#0099FF]">{fs.footageName}</span>
                                        <span className="text-[9px] font-mono">{fs.startTime}-{fs.endTime}</span>
                                      </div>
                                      <span className="text-[10px] text-muted-foreground italic">{fs.sceneName}</span>
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-6 align-top">
                    {isEditing ? (
                      <Input 
                        value={scene.color}
                        onChange={(e) => handleUpdateScene(scene.id, { color: e.target.value })}
                        className="h-8 text-[10px] font-bold bg-white"
                      />
                    ) : (
                      <Badge 
                        variant="secondary" 
                        className={`text-[10px] font-bold h-6 px-2 border-none ${getColorBadgeClass(scene.color)}`}
                      >
                        {scene.color}
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-6 text-xs text-muted-foreground align-top">
                    {isEditing ? (
                      <Textarea 
                         value={scene.notes}
                         onChange={(e) => handleUpdateScene(scene.id, { notes: e.target.value })}
                         className="text-xs min-h-[80px] bg-white"
                      />
                    ) : (
                      scene.notes === 'No notes' || !scene.notes ? (
                        <span className="italic opacity-50">No notes</span>
                      ) : (
                        scene.notes
                      )
                    )}
                  </td>
                  {isEditing && (
                    <td className="px-4 py-6 align-top text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-[#0099FF] hover:bg-[#0099FF]/10"
                          title="Duplicate Scene"
                          onClick={() => handleDuplicateScene(scene.id)}
                        >
                          <Copy size={14} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-[#0099FF] hover:bg-[#0099FF]/10"
                          title="Add Scene Below"
                          onClick={() => handleAddNewScene(scene.id)}
                        >
                          <Plus size={14} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          title="Delete Scene"
                          onClick={() => handleDeleteScene(scene.id)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  )}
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

function getColorBadgeClass(color: string) {
  switch (color.toLowerCase()) {
    case 'any': return 'bg-[#F3E8FF] text-[#7E22CE]';
    case 'beige': return 'bg-[#F5F5F4] text-[#78716C]';
    case 'navy blue': return 'bg-[#DBEAFE] text-[#1D4ED8]';
    case 'black': return 'bg-[#F1F5F9] text-[#475569]';
    default: return 'bg-muted text-muted-foreground';
  }
}
