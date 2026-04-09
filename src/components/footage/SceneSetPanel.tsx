import React, { useState } from 'react';
import { 
  Play, 
  Clock, 
  Tag, 
  Download, 
  Share2, 
  Trash2, 
  Plus,
  Scissors,
  Layers,
  ArrowLeft,
  Save,
  ChevronDown,
  ChevronRight,
  X,
  Merge
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Footage, Scene, SceneSet } from '@/types';

interface SceneSetPanelProps {
  footage: Footage;
  onBack: () => void;
}

export default function SceneSetPanel({ footage: initialFootage, onBack }: SceneSetPanelProps) {
  const [footage, setFootage] = useState<Footage>(initialFootage);

  const handleUpdateScene = (setId: string, sceneId: string, updates: Partial<Scene>) => {
    setFootage(prev => ({
      ...prev,
      sceneSets: prev.sceneSets.map(set => {
        if (set.id !== setId) return set;
        return {
          ...set,
          scenes: set.scenes.map(scene => {
            if (scene.id !== sceneId) return scene;
            return { ...scene, ...updates };
          })
        };
      })
    }));
  };

  const handleAddBelow = (setId: string, index: number) => {
    const newScene: Scene = {
      id: `new-${Date.now()}`,
      name: '',
      startTime: '',
      endTime: '',
      tags: []
    };

    setFootage(prev => ({
      ...prev,
      sceneSets: prev.sceneSets.map(set => {
        if (set.id !== setId) return set;
        const newScenes = [...set.scenes];
        newScenes.splice(index + 1, 0, newScene);
        return { ...set, scenes: newScenes };
      })
    }));
  };

  const handleMerge = (setId: string, index: number) => {
    setFootage(prev => ({
      ...prev,
      sceneSets: prev.sceneSets.map(set => {
        if (set.id !== setId) return set;
        if (index >= set.scenes.length - 1) return set;

        const current = set.scenes[index];
        const next = set.scenes[index + 1];

        const mergedScene: Scene = {
          ...current,
          endTime: next.endTime,
          name: `${current.name} ${next.name}`.trim(),
          tags: Array.from(new Set([...current.tags, ...next.tags]))
        };

        const newScenes = [...set.scenes];
        newScenes.splice(index, 2, mergedScene);
        return { ...set, scenes: newScenes };
      })
    }));
  };

  const handleAddTag = (setId: string, sceneId: string, tag: string) => {
    if (!tag.trim()) return;
    setFootage(prev => ({
      ...prev,
      sceneSets: prev.sceneSets.map(set => {
        if (set.id !== setId) return set;
        return {
          ...set,
          scenes: set.scenes.map(scene => {
            if (scene.id !== sceneId) return scene;
            if (scene.tags.includes(tag)) return scene;
            return { ...scene, tags: [...scene.tags, tag] };
          })
        };
      })
    }));
  };

  const handleRemoveTag = (setId: string, sceneId: string, tagToRemove: string) => {
    setFootage(prev => ({
      ...prev,
      sceneSets: prev.sceneSets.map(set => {
        if (set.id !== setId) return set;
        return {
          ...set,
          scenes: set.scenes.map(scene => {
            if (scene.id !== sceneId) return scene;
            return { ...scene, tags: scene.tags.filter(t => t !== tagToRemove) };
          })
        };
      })
    }));
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <header className="h-16 border-b border-border bg-white flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8">
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-sm font-bold">{footage.title}</h1>
            <p className="text-[10px] text-muted-foreground">{footage.sceneSets.length} different split versions available</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-9 text-[#0099FF] border-[#0099FF]/20 hover:bg-[#0099FF]/5">
            <Plus size={16} className="mr-2" />
            Add New Split Version
          </Button>
          <Button size="sm" className="h-9 bg-[#0099FF] hover:bg-[#0088EE] text-white">
            Save Changes
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Video & Info */}
        <div className="w-[400px] border-r border-border bg-white flex flex-col shrink-0">
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              {/* Video Preview */}
              <div className="aspect-video bg-black rounded-lg relative group overflow-hidden">
                <img 
                  src={footage.thumbnail} 
                  alt={footage.title} 
                  className="w-full h-full object-contain opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="icon" variant="secondary" className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20">
                    <Play size={28} fill="currentColor" />
                  </Button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between text-[10px] text-white font-mono">
                    <span>0:00</span>
                    <span>{footage.duration}</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-[#0099FF] w-0" />
                  </div>
                </div>
              </div>

              {/* Video Information */}
              <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Video Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  <InfoCard label="DURATION" value={footage.duration} />
                  <InfoCard label="RESOLUTION" value={footage.resolution} />
                  <InfoCard label="FORMAT" value={footage.format} />
                  <InfoCard label="SOURCE" value={footage.source} />
                  <InfoCard label="TYPE" value={footage.type} />
                  <InfoCard label="IMPACT" value={footage.impact} valueClass={getImpactColor(footage.impact)} />
                </div>
              </section>
            </div>
          </ScrollArea>
        </div>

        {/* Right Panel: Scene Sets */}
        <div className="flex-1 flex flex-col min-w-0">
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Scene Sets</h3>
              
              <Accordion type="multiple" defaultValue={footage.sceneSets.map(s => s.id)} className="space-y-4">
                {footage.sceneSets.map((set) => (
                  <AccordionItem key={set.id} value={set.id} className="border border-border rounded-lg bg-white overflow-hidden px-0">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30">
                      <div className="flex items-center justify-between w-full pr-4">
                        <span className="text-xs font-bold">{set.name}</span>
                        <span className="text-[10px] text-muted-foreground">{set.scenes.length} scenes</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4 pt-2 space-y-6">
                      {set.scenes.map((scene, index) => (
                        <div key={scene.id} className="space-y-3 relative">
                          {index > 0 && <Separator className="mb-6" />}
                          
                          <div className="flex items-start gap-4">
                            <span className="text-[10px] font-bold text-muted-foreground mt-2 w-4">{index + 1}</span>
                            
                            <div className="flex-1 space-y-3">
                              {/* Title & Actions */}
                              <div className="flex items-start justify-between gap-4">
                                <Input 
                                  value={scene.name}
                                  onChange={(e) => handleUpdateScene(set.id, scene.id, { name: e.target.value })}
                                  placeholder="Scene description..."
                                  className="h-8 text-xs font-medium border-none bg-transparent hover:bg-muted/50 focus:bg-white p-0 focus:ring-0"
                                />
                                <div className="flex items-center gap-1 shrink-0">
                                  <ActionButton label="Set Start" onClick={() => {}} />
                                  <ActionButton label="Set End" onClick={() => {}} />
                                  <ActionButton label="Add Below" variant="success" onClick={() => handleAddBelow(set.id, index)} />
                                  {index < set.scenes.length - 1 && (
                                    <ActionButton label="Merge" icon={<Merge size={12} className="ml-1" />} onClick={() => handleMerge(set.id, index)} />
                                  )}
                                </div>
                              </div>

                              {/* Tags */}
                              <div className="flex flex-wrap items-center gap-2">
                                {scene.tags.map(tag => (
                                  <Badge key={tag} variant="secondary" className="bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD] text-[10px] h-5 px-1.5 gap-1 border-none">
                                    {tag}
                                    <X size={10} className="cursor-pointer" onClick={() => handleRemoveTag(set.id, scene.id, tag)} />
                                  </Badge>
                                ))}
                                <button className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1">
                                  <Plus size={10} />
                                  add tag
                                </button>
                              </div>

                              {/* Time Inputs */}
                              <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                                <span>Start</span>
                                <Input 
                                  value={scene.startTime}
                                  onChange={(e) => handleUpdateScene(set.id, scene.id, { startTime: e.target.value })}
                                  className="w-16 h-7 text-center font-mono text-[10px] bg-white border-border"
                                />
                                <ChevronRight size={12} />
                                <span>End</span>
                                <Input 
                                  value={scene.endTime}
                                  onChange={(e) => handleUpdateScene(set.id, scene.id, { endTime: e.target.value })}
                                  className="w-16 h-7 text-center font-mono text-[10px] bg-white border-border"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value, valueClass = "text-foreground" }: { label: string, value: string, valueClass?: string }) {
  return (
    <div className="bg-[#F8FAFC] p-3 rounded-lg border border-border/50">
      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-xs font-semibold ${valueClass}`}>{value}</p>
    </div>
  );
}

function ActionButton({ label, onClick, icon, variant = 'default' }: { label: string, onClick: () => void, icon?: React.ReactNode, variant?: 'default' | 'success' }) {
  const variantClasses = variant === 'success' 
    ? "text-[#22C55E] border-[#22C55E]/20 hover:bg-[#22C55E]/5" 
    : "text-muted-foreground border-border hover:bg-muted";

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={onClick}
      className={`h-7 px-2 text-[10px] font-bold ${variantClasses}`}
    >
      {label}
      {icon}
    </Button>
  );
}

function getImpactColor(impact: string) {
  switch (impact) {
    case 'Very high': return 'text-[#166534]';
    case 'High': return 'text-[#22C55E]';
    case 'Medium': return 'text-[#F59E0B]';
    case 'Low': return 'text-[#EF4444]';
    default: return 'text-muted-foreground';
  }
}
