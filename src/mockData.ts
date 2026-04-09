import { Footage, AdMedia, NavScript } from './types';

export const MOCK_NAV_SCRIPTS: NavScript[] = [
  {
    id: 'ns1',
    version: 'V 2.0.2',
    scenes: [
      {
        id: 'nss1',
        sceneNumber: 1,
        textOverlay: '"Are you tired of uncomfortable pants?"',
        effects: 'Zoom in on frustrated face, desaturated colors',
        voiceOver: 'Are you tired of uncomfortable pants digging into your waist?',
        footageScenes: [
          {
            footageId: '1',
            footageName: 'studio_sandy_hook_01',
            sceneId: 's1',
            sceneName: 'Opening shot with product showcase',
            startTime: '0:03',
            endTime: '0:06'
          }
        ],
        color: 'Any',
        notes: 'Make sure the expression is clearly frustrated.'
      },
      {
        id: 'nss2',
        sceneNumber: 2,
        textOverlay: '"Introducing SonaShape"',
        effects: 'Brighten colors, pop-up text effect',
        voiceOver: 'Introducing the SonaShape Corduroy pants.',
        footageScenes: [
          {
            footageId: '3',
            footageName: 'klingai_waistband_stretch_04',
            sceneId: 's11',
            sceneName: 'Stretch demo',
            startTime: '0:01',
            endTime: '0:07'
          }
        ],
        color: 'Beige',
        notes: 'Focus on the elastic waistband stretch.'
      },
      {
        id: 'nss3',
        sceneNumber: 3,
        textOverlay: '"All day comfort"',
        effects: 'Slow motion walking',
        voiceOver: 'Experience all day comfort, whether you\'re relaxing or on the go.',
        footageScenes: [
          {
            footageId: '5',
            footageName: 'fiverr_jennifer_slowmo_03',
            sceneId: 's-fiverr-1',
            sceneName: 'Slowmo walk',
            startTime: '0:12',
            endTime: '0:21'
          }
        ],
        color: 'Navy Blue',
        notes: 'Model should look relaxed and happy.'
      },
      {
        id: 'nss4',
        sceneNumber: 4,
        textOverlay: '"Perfect for outdoors"',
        effects: 'Brighten',
        voiceOver: 'Take a walk in the park...',
        footageScenes: [
          {
            footageId: '6',
            footageName: 'shutterstock_nature_drone_01',
            sceneId: 's14',
            sceneName: 'Drone forest',
            startTime: '0:05',
            endTime: '0:10'
          }
        ],
        color: 'Black',
        notes: 'No notes'
      },
      {
        id: 'nss5',
        sceneNumber: 5,
        textOverlay: '"No more tight waistbands"',
        effects: 'Arrow graphic to waist',
        voiceOver: 'The elastic waist conforms to you.',
        footageScenes: [
          {
            footageId: '1',
            footageName: 'studio_sandy_hook_01',
            sceneId: 's2',
            sceneName: 'Problem statement',
            startTime: '0:02',
            endTime: '0:06'
          }
        ],
        color: 'Beige',
        notes: 'No notes'
      },
      {
        id: 'nss6',
        sceneNumber: 6,
        textOverlay: '"Get yours today!"',
        effects: 'Call to action animation',
        voiceOver: 'Click the link below to shop now.',
        footageScenes: [
          {
            footageId: '1',
            footageName: 'studio_sandy_hook_01',
            sceneId: 's3',
            sceneName: 'Logo reveal',
            startTime: '0:15',
            endTime: '0:19'
          }
        ],
        color: 'Any',
        notes: 'No notes'
      }
    ]
  }
];

export const MOCK_ADS: AdMedia[] = [
  {
    id: 'ad1',
    version: 'V 2.0.2',
    thumbnail: 'https://picsum.photos/seed/ad1/100/100',
    dmcaNote: 'DMCA Note',
    releaseNote: 'Release Note',
    navScriptId: 'ns1',
    spent: '$00.00',
    roas: 0.00,
    cpm: '$30.45',
    ctr: '3.30%',
    cr: '88.15%'
  },
  {
    id: 'ad2',
    version: 'V 2.0.1',
    thumbnail: 'https://picsum.photos/seed/ad2/100/100',
    dmcaNote: 'DMCA Note',
    releaseNote: 'Release Note',
    navScriptId: 'ns1',
    spent: '$2698.43',
    roas: 1.89,
    cpm: '$30.45',
    ctr: '3.30%',
    cr: '88.15%'
  },
  {
    id: 'ad3',
    version: 'V 1.0.6',
    thumbnail: 'https://picsum.photos/seed/ad3/100/100',
    dmcaNote: 'DMCA Note',
    releaseNote: 'Release Note',
    navScriptId: 'ns1',
    spent: '$2698.43',
    roas: 1.89,
    cpm: '$30.45',
    ctr: '7.15%',
    cr: '7.15%'
  },
  {
    id: 'ad4',
    version: 'V 1.0.5',
    thumbnail: 'https://picsum.photos/seed/ad4/100/100',
    dmcaNote: 'DMCA Note',
    releaseNote: 'Release Note',
    navScriptId: 'ns1',
    spent: '$2698.43',
    roas: 1.89,
    cpm: '$30.45',
    ctr: '3.30%',
    cr: '7.15%'
  },
  {
    id: 'ad5',
    version: 'V 1.0.4',
    thumbnail: 'https://picsum.photos/seed/ad5/100/100',
    dmcaNote: 'DMCA Note',
    releaseNote: 'Release Note',
    navScriptId: 'ns1',
    spent: '$2698.43',
    roas: 1.89,
    cpm: '$30.45',
    ctr: '3.30%',
    cr: '7.15%'
  }
];

export const MOCK_FOOTAGE: Footage[] = [
  {
    id: '1',
    title: 'studio_sandy_hook_01',
    duration: '2:30',
    resolution: '1920x1080',
    fps: 60,
    format: 'MP4',
    fileSize: '1.2 GB',
    thumbnail: 'https://picsum.photos/seed/studio/800/450',
    dateAdded: '3 days ago',
    library: 'Library',
    tags: ['studio', 'hook'],
    source: 'Studio',
    type: 'Original',
    sceneTags: ['Hook', 'Close-up', 'Frustrated'],
    alsoLinkedTo: ['ShapeCloudy4'],
    impact: 'High',
    spent: '$2,698.43',
    roas: 1.89,
    cr: '7.15%',
    ctr: '3.30%',
    sceneSets: [
      {
        id: 'ss1',
        name: 'Version 1: Standard Split',
        scenes: [
          { id: 's1', name: 'Opening shot with product showcase', startTime: '0:00', endTime: '0:05', tags: ['Hook'] },
          { id: 's2', name: 'Problem statement with customer testimonial', startTime: '0:05', endTime: '0:12', tags: ['Hook'] },
          { id: 's3', name: 'Brand introduction and logo reveal', startTime: '0:12', endTime: '0:18', tags: ['Feature'] },
        ]
      },
      {
        id: 'ss2',
        name: 'Version 2: Quick Hook Split',
        scenes: [
          { id: 's4', name: 'Fast hook with product', startTime: '0:00', endTime: '0:03', tags: ['Hook'] },
          { id: 's5', name: 'Quick benefits', startTime: '0:03', endTime: '0:08', tags: ['Benefit'] },
          { id: 's6', name: 'CTA', startTime: '0:08', endTime: '0:12', tags: ['CTA'] },
        ]
      },
      {
        id: 'ss3',
        name: 'Version 3: Feature-focused Split',
        scenes: [
          { id: 's7', name: 'Feature 1 detail', startTime: '0:00', endTime: '0:10', tags: ['Feature'] },
          { id: 's8', name: 'Feature 2 detail', startTime: '0:10', endTime: '0:20', tags: ['Feature'] },
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'taobao_borrow_comfort_walk_02',
    duration: '00:21',
    resolution: '1080p',
    fps: 120,
    format: 'MOV',
    fileSize: '850 MB',
    thumbnail: 'https://picsum.photos/seed/taobao/800/450',
    dateAdded: '1 week ago',
    library: 'Library',
    tags: ['taobao', 'walk'],
    source: 'Taobao',
    type: 'Borrow',
    sceneTags: ['Comfort demo', 'Walking', 'Outdoor'],
    alsoLinkedTo: ['ShapeCloudy4', 'RosyCurve 3.0'],
    impact: 'Very high',
    spent: '$1,245.12',
    roas: 2.45,
    cr: '8.20%',
    ctr: '4.12%',
    sceneSets: [
      {
        id: 'ss4',
        name: 'Default Split',
        scenes: [
          { id: 's9', name: 'Walking outdoor', startTime: '0:00', endTime: '0:10', tags: ['Lifestyle'] },
          { id: 's10', name: 'Close up on shoes', startTime: '0:10', endTime: '0:21', tags: ['Product'] },
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'klingai_waistband_stretch_04',
    duration: '00:07',
    resolution: '4K',
    fps: 24,
    format: 'MP4',
    fileSize: '2.1 GB',
    thumbnail: 'https://picsum.photos/seed/klingai/800/450',
    dateAdded: '5 days ago',
    library: 'Library',
    tags: ['klingai', 'stretch'],
    source: 'Kling AI',
    type: 'Original',
    sceneTags: ['Waistband', 'Stretch demo'],
    alsoLinkedTo: [],
    impact: 'Low',
    spent: '$450.00',
    roas: 0.85,
    cr: '2.10%',
    ctr: '1.50%',
    sceneSets: [
      {
        id: 'ss5',
        name: 'Standard Split',
        scenes: [
          { id: 's11', name: 'Stretch demo', startTime: '0:00', endTime: '0:07', tags: ['Demo'] },
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'douyin_borrow_outdoor_lifestyle_06',
    duration: '00:21',
    resolution: '4K',
    fps: 30,
    format: 'MP4',
    fileSize: '3.4 GB',
    thumbnail: 'https://picsum.photos/seed/douyin/800/450',
    dateAdded: '3 days ago',
    library: 'Library',
    tags: ['douyin', 'outdoor'],
    source: 'Douyin',
    type: 'Borrow',
    sceneTags: ['Lifestyle', 'Outdoor', 'Natural light'],
    alsoLinkedTo: [],
    impact: 'Medium',
    spent: '$890.30',
    roas: 1.42,
    cr: '5.40%',
    ctr: '2.80%',
    sceneSets: [
      {
        id: 'ss6',
        name: 'Lifestyle Split',
        scenes: [
          { id: 's12', name: 'Outdoor walk', startTime: '0:00', endTime: '0:10', tags: ['Lifestyle'] },
          { id: 's13', name: 'Natural light shot', startTime: '0:10', endTime: '0:21', tags: ['Aesthetic'] },
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'fiverr_jennifer_slowmo_03',
    duration: '00:00',
    resolution: '4K',
    fps: 60,
    format: 'MP4',
    fileSize: '1.5 GB',
    thumbnail: 'https://picsum.photos/seed/fiverr/800/450',
    dateAdded: 'Needs timecode tagging',
    library: 'Library',
    tags: ['fiverr', 'slowmo'],
    source: 'Fiverr',
    type: 'Original',
    sceneTags: [],
    alsoLinkedTo: [],
    impact: 'Medium',
    needsTagging: true,
    spent: '$0.00',
    roas: 0.00,
    cr: '0.00%',
    ctr: '0.00%',
    sceneSets: [
      {
        id: 'ss-fiverr',
        name: 'Draft Split',
        scenes: [
          { id: 's-fiverr-1', name: 'Slowmo walk', startTime: '0:00', endTime: '0:10', tags: ['Lifestyle'] },
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'shutterstock_nature_drone_01',
    duration: '00:15',
    resolution: '4K',
    fps: 30,
    format: 'MP4',
    fileSize: '500 MB',
    thumbnail: 'https://picsum.photos/seed/nature/800/450',
    dateAdded: '4 days ago',
    library: 'Library',
    tags: ['nature', 'drone'],
    source: 'Studio',
    type: 'Original',
    sceneTags: ['Aerial', 'Forest'],
    alsoLinkedTo: [],
    impact: 'High',
    spent: '$3,120.50',
    roas: 2.15,
    cr: '6.80%',
    ctr: '3.50%',
    sceneSets: [
      {
        id: 'ss7',
        name: 'Aerial Split',
        scenes: [
          { id: 's14', name: 'Drone forest', startTime: '0:00', endTime: '0:15', tags: ['Aerial'] },
        ]
      }
    ]
  },
  {
    id: '7',
    title: 'envato_city_night_walk_04',
    duration: '00:30',
    resolution: '1080p',
    fps: 24,
    format: 'MP4',
    fileSize: '300 MB',
    thumbnail: 'https://picsum.photos/seed/city/800/450',
    dateAdded: '5 days ago',
    library: 'Library',
    tags: ['city', 'night'],
    source: 'Taobao',
    type: 'Borrow',
    sceneTags: ['Night', 'City', 'Walk'],
    alsoLinkedTo: ['ShapeCloudy4'],
    impact: 'Medium',
    spent: '$1,540.20',
    roas: 1.65,
    cr: '4.20%',
    ctr: '2.10%',
    sceneSets: [
      {
        id: 'ss8',
        name: 'Night Walk Split',
        scenes: [
          { id: 's15', name: 'City walk', startTime: '0:00', endTime: '0:30', tags: ['Night'] },
        ]
      }
    ]
  },
  {
    id: '8',
    title: 'pexels_cooking_close_up_02',
    duration: '00:10',
    resolution: '4K',
    fps: 60,
    format: 'MP4',
    fileSize: '200 MB',
    thumbnail: 'https://picsum.photos/seed/cooking/800/450',
    dateAdded: '6 days ago',
    library: 'Library',
    tags: ['cooking', 'food'],
    source: 'Studio',
    type: 'Original',
    sceneTags: ['Cooking', 'Close-up'],
    alsoLinkedTo: [],
    impact: 'High',
    sceneSets: [
      {
        id: 'ss9',
        name: 'Cooking Split',
        scenes: [
          { id: 's16', name: 'Close up cooking', startTime: '0:00', endTime: '0:10', tags: ['Food'] },
        ]
      }
    ]
  },
  {
    id: '9',
    title: 'pixabay_beach_waves_05',
    duration: '00:20',
    resolution: '4K',
    fps: 30,
    format: 'MP4',
    fileSize: '400 MB',
    thumbnail: 'https://picsum.photos/seed/beach/800/450',
    dateAdded: '1 week ago',
    library: 'Library',
    tags: ['beach', 'waves'],
    source: 'Taobao',
    type: 'Borrow',
    sceneTags: ['Beach', 'Waves'],
    alsoLinkedTo: [],
    impact: 'Low',
    sceneSets: [
      {
        id: 'ss10',
        name: 'Beach Split',
        scenes: [
          { id: 's17', name: 'Waves crashing', startTime: '0:00', endTime: '0:20', tags: ['Nature'] },
        ]
      }
    ]
  },
  {
    id: '10',
    title: 'videvo_office_meeting_03',
    duration: '00:45',
    resolution: '1080p',
    fps: 24,
    format: 'MP4',
    fileSize: '600 MB',
    thumbnail: 'https://picsum.photos/seed/office/800/450',
    dateAdded: '1 week ago',
    library: 'Library',
    tags: ['office', 'meeting'],
    source: 'Studio',
    type: 'Original',
    sceneTags: ['Office', 'Meeting'],
    alsoLinkedTo: ['RosyCurve 3.0'],
    impact: 'Medium',
    sceneSets: [
      {
        id: 'ss11',
        name: 'Office Split',
        scenes: [
          { id: 's18', name: 'Meeting room', startTime: '0:00', endTime: '0:45', tags: ['Office'] },
        ]
      }
    ]
  },
  {
    id: '11',
    title: 'storyblocks_fitness_workout_01',
    duration: '00:25',
    resolution: '4K',
    fps: 60,
    format: 'MP4',
    fileSize: '450 MB',
    thumbnail: 'https://picsum.photos/seed/fitness/800/450',
    dateAdded: '2 weeks ago',
    library: 'Library',
    tags: ['fitness', 'workout'],
    source: 'Taobao',
    type: 'Borrow',
    sceneTags: ['Fitness', 'Workout'],
    alsoLinkedTo: [],
    impact: 'High',
    sceneSets: [
      {
        id: 'ss12',
        name: 'Fitness Split',
        scenes: [
          { id: 's19', name: 'Workout session', startTime: '0:00', endTime: '0:25', tags: ['Fitness'] },
        ]
      }
    ]
  },
  {
    id: '12',
    title: 'motionarray_tech_background_02',
    duration: '00:12',
    resolution: '4K',
    fps: 30,
    format: 'MP4',
    fileSize: '150 MB',
    thumbnail: 'https://picsum.photos/seed/tech/800/450',
    dateAdded: '2 weeks ago',
    library: 'Library',
    tags: ['tech', 'background'],
    source: 'Studio',
    type: 'Original',
    sceneTags: ['Tech', 'Abstract'],
    alsoLinkedTo: [],
    impact: 'Low',
    sceneSets: [
      {
        id: 'ss13',
        name: 'Tech Split',
        scenes: [
          { id: 's20', name: 'Abstract background', startTime: '0:00', endTime: '0:12', tags: ['Tech'] },
        ]
      }
    ]
  }
];
