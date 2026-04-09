import React from 'react';
import { 
  Film, 
  Library, 
  FolderOpen, 
  Settings, 
  Search, 
  Bell, 
  User,
  LayoutGrid,
  List,
  ChevronRight,
  Plus
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-72 border-r border-border bg-white flex flex-col shrink-0 sticky top-0 h-screen">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0099FF] rounded-lg flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <div>
              <h2 className="font-bold text-sm leading-tight">SELLESS</h2>
              <p className="text-[10px] text-muted-foreground">Selless Product Content</p>
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">1.9.916</span>
        </div>

        <div className="px-4 py-2 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <select className="bg-white border border-border rounded px-2 py-1 text-xs outline-none">
              <option>All stores</option>
            </select>
            <select className="bg-white border border-border rounded px-2 py-1 text-xs outline-none">
              <option>Active</option>
            </select>
          </div>
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
            <Input 
              placeholder="Search product label" 
              className="pl-8 h-8 text-xs bg-white border-border"
            />
          </div>
        </div>

        <ScrollArea className="flex-1 px-2">
          <div className="space-y-1 py-2">
            <ProductSidebarItem 
              name="Slub-Textured Straight-Leg Pants" 
              time="1 day ago" 
              image="https://picsum.photos/seed/pants/40/40"
            />
            <ProductSidebarItem 
              name="AiryStretch - Ice Silk Mesh Pants" 
              time="1 day ago • v1.0 - NFT" 
              image="https://picsum.photos/seed/airystretch/40/40"
              active
            />
            <ProductSidebarItem 
              name="ShapeCloudy4 - Support Bra" 
              time="1 day ago" 
              image="https://picsum.photos/seed/bra/40/40"
            />
            <ProductSidebarItem 
              name="RosyCurve 3.0 - Lift & Support Bra" 
              time="2 days ago" 
              image="https://picsum.photos/seed/rosy/40/40"
            />
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border">
          <Button className="w-full bg-[#0099FF] hover:bg-[#0088EE] text-white gap-2 h-10">
            <Plus size={18} />
            Add New Product
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
        {/* Top Header */}
        <header className="bg-white border-b border-border shrink-0">
          <div className="px-8 pt-6 pb-2">
            <h1 className="text-2xl font-bold">Product</h1>
          </div>
          <div className="px-8 flex items-center gap-6 overflow-x-auto no-scrollbar">
            <TabItem label="Images" active={activeTab === 'Images'} onClick={() => onTabChange('Images')} />
            <TabItem label="Variants (1)" active={activeTab === 'Variants (1)'} onClick={() => onTabChange('Variants (1)')} />
            <TabItem label="Description" active={activeTab === 'Description'} onClick={() => onTabChange('Description')} />
            <TabItem label="Product Pages" active={activeTab === 'Product Pages'} onClick={() => onTabChange('Product Pages')} />
            <TabItem label="Config BVF" active={activeTab === 'Config BVF'} onClick={() => onTabChange('Config BVF')} />
            <TabItem label="Google Merchant" active={activeTab === 'Google Merchant'} onClick={() => onTabChange('Google Merchant')} />
            <TabItem label="Logrocket" active={activeTab === 'Logrocket'} onClick={() => onTabChange('Logrocket')} />
            <TabItem label="Facebook Ads Content" active={activeTab === 'Facebook Ads Content'} onClick={() => onTabChange('Facebook Ads Content')} />
            <TabItem label="Footage" active={activeTab === 'Footage'} onClick={() => onTabChange('Footage')} />
            <TabItem label="ShopHelp Media" active={activeTab === 'ShopHelp Media'} onClick={() => onTabChange('ShopHelp Media')} />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}

function ProductSidebarItem({ name, time, image, active = false }: { name: string, time: string, image: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors ${active ? 'bg-[#E0F2FE]' : 'hover:bg-muted'}`}>
      <div className="w-10 h-10 rounded bg-muted overflow-hidden shrink-0">
        <img src={image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="min-w-0">
        <p className={`text-xs font-medium truncate ${active ? 'text-[#0099FF]' : 'text-foreground'}`}>{name}</p>
        <p className="text-[10px] text-muted-foreground truncate">{time}</p>
      </div>
    </div>
  );
}

function TabItem({ label, active = false, onClick }: { label: string, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`
        px-1 py-2 text-sm font-medium cursor-pointer border-b-2 transition-colors whitespace-nowrap
        ${active ? 'border-[#0099FF] text-[#0099FF]' : 'border-transparent text-muted-foreground hover:text-foreground'}
      `}
    >
      {label}
    </div>
  );
}


function SidebarItem({ 
  icon, 
  label, 
  active = false, 
  count 
}: { 
  icon?: React.ReactNode; 
  label: string; 
  active?: boolean;
  count?: number;
}) {
  return (
    <button className={`
      w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors
      ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
    `}>
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {count !== undefined && (
        <span className="text-[10px] font-bold bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
          {count}
        </span>
      )}
    </button>
  );
}
