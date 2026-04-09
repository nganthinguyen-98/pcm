export interface Scene {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  tags: string[];
}

export interface SceneSet {
  id: string;
  name: string;
  scenes: Scene[];
}

export interface Footage {
  id: string;
  title: string;
  duration: string;
  resolution: string;
  fps: number;
  format: string;
  fileSize: string;
  thumbnail: string;
  dateAdded: string;
  library: string;
  sceneSets: SceneSet[];
  tags: string[];
  source: string;
  type: 'Original' | 'Borrow';
  sceneTags: string[];
  alsoLinkedTo: string[];
  impact: 'High' | 'Very high' | 'Low' | 'Medium';
  needsTagging?: boolean;
  spent?: string;
  roas?: number;
  cr?: string;
  ctr?: string;
}

export interface FootageSceneRef {
  footageId: string;
  footageName: string;
  sceneId: string;
  sceneName: string;
  startTime: string;
  endTime: string;
  thumbnail?: string;
}

export interface NavScriptScene {
  id: string;
  sceneNumber: number;
  textOverlay: string;
  effects: string;
  voiceOver: string;
  footageScenes: FootageSceneRef[];
  color: string;
  notes: string;
}

export interface NavScript {
  id: string;
  version: string;
  scenes: NavScriptScene[];
}

export interface AdMedia {
  id: string;
  version: string;
  thumbnail: string;
  dmcaNote: string;
  releaseNote: string;
  navScriptId: string;
  spent: string;
  roas: number;
  cpm: string;
  ctr: string;
  cr: string;
}

export type ViewMode = 'grid' | 'list';
