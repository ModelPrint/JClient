export interface Cosmetic {
  id: string;
  name: string;
  description: string;
  category: 'cape' | 'particle' | 'hat' | 'emote';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  previewUrl: string;
  isFree: boolean;
  isEquipped: boolean;
}

export const mockData = {
  mods: [
    {
      id: 1,
      title: 'OptiFine',
      description: 'High-performance fabric API optimization',
      thumbnail: '/mods/optifine.png',
      compatibility: { version: '1.20.1', fabric: true, material: true },
      downloadUrl: '/api/mods/optifine.zip',
      size: 5,
      rating: 4.5
    },
    {
      id: 2,
      title: 'Sodium',
      description: 'Modern Minecraft renderer for optimal FPS',
      thumbnail: '/mods/sodium.png',
      compatibility: { version: '1.20.1', fabric: true, material: true },
      downloadUrl: '/api/mods/sodium.zip',
      size: 2,
      rating: 4.8
    },
    {
      id: 3,
      title: 'Sodium Extra',
      description: 'Extended features for Sodium',
      thumbnail: '/mods/sodium-extra.png',
      compatibility: { version: '1.20.1', fabric: true, material: true },
      downloadUrl: '/api/mods/sodium-extra.zip',
      size: 1.5,
      rating: 4.2
    },
    {
      id: 4,
      title: 'Iris Shaders',
      description: 'High-quality shader packs',
      thumbnail: '/shaders/iris.png',
      compatibility: { version: '1.20.1', fabric: false, material: true },
      downloadUrl: '/api/shaders/iris.zip',
      size: 3,
      rating: 4.7
    },
    {
      id: 5,
      title: 'Journey Map',
      description: 'Minimap and waypoint system',
      thumbnail: '/mods/journey-map.png',
      compatibility: { version: '1.20.1', fabric: true, material: true },
      downloadUrl: '/api/mods/journey-map.zip',
      size: 4,
      rating: 4.0
    },
    {
      id: 6,
      title: 'Entity Culling',
      description: 'Removes unused entities from chunk rendering',
      thumbnail: '/mods/entity-culling.png',
      compatibility: { version: '1.20.1', fabric: false, material: true },
      downloadUrl: '/api/mods/entity-culling.zip',
      size: 2,
      rating: 4.9
    }
  ],
  resourcePacks: [
    {
      id: 1,
      title: 'Cubic Chunks',
      description: '3D particles and realistic skyboxes',
      thumbnail: '/resource-packs/cubic-chunks.png',
      compatibility: { version: '1.20.1', fabric: true },
      downloadUrl: '/api/resource-packs/cubic-chunks.zip',
      size: 8,
      rating: 4.3
    },
    {
      id: 2,
      title: 'Just Enough Paintings',
      description: 'Extensive painting customization',
      thumbnail: '/resource-packs/jep.png',
      compatibility: { version: '1.20.1', fabric: false },
      downloadUrl: '/api/resource-packs/jep.zip',
      size: 3,
      rating: 4.6
    }
  ],
  shaders: [
    {
      id: 1,
      title: 'SEUS 3.2',
      description: 'Epicixel 3 - Realistic graphics',
      thumbnail: '/shaders/seus.png',
      compatibility: { version: '1.20.1', fabric: false },
      downloadUrl: '/api/shaders/seus.zip',
      size: 15,
      rating: 4.4
    },
    {
      id: 2,
      title: 'Complementary Shaders',
      description: 'Smooth graphics for low-end systems',
      thumbnail: '/shaders/complementary.png',
      compatibility: { version: '1.20.1', fabric: false },
      downloadUrl: '/api/shaders/complementary.zip',
      size: 2,
      rating: 4.1
    }
  ],
  cosmetics: [
    {
      id: 'cape-draconic',
      name: 'DraconicCape',
      description: 'Animated dragon wings Cape',
      category: 'cape',
      rarity: 'epic',
      previewUrl: '/cosmetics/draconic-cape.png',
      isFree: true,
      isEquipped: false,
    },
    {
      id: 'cape-galaxy',
      name: 'Galaxy Cape',
      description: 'A cosmic nebula flowing behind you',
      category: 'cape',
      rarity: 'legendary',
      previewUrl: '/cosmetics/galaxy-cape.png',
      isFree: false,
      isEquipped: false,
    },
    {
      id: 'particle-ninja',
      name: 'Ninja Star Effect',
      description: 'Particle trail on movement',
      category: 'particle',
      rarity: 'rare',
      previewUrl: '/cosmetics/ninja.png',
      isFree: true,
      isEquipped: false,
    },
    {
      id: 'particle-flame',
      name: 'Flame Aura',
      description: 'Blazing fire particles around you',
      category: 'particle',
      rarity: 'epic',
      previewUrl: '/cosmetics/flame.png',
      isFree: false,
      isEquipped: false,
    },
    {
      id: 'hat-tophat',
      name: 'Top Hat',
      description: 'A stylish top hat',
      category: 'hat',
      rarity: 'common',
      previewUrl: '/cosmetics/tophat.png',
      isFree: true,
      isEquipped: false,
    },
    {
      id: 'hat-crown',
      name: 'Golden Crown',
      description: 'Rule the server in style',
      category: 'hat',
      rarity: 'legendary',
      previewUrl: '/cosmetics/crown.png',
      isFree: false,
      isEquipped: false,
    },
    {
      id: 'emote-dab',
      name: 'Dab',
      description: 'Strike a pose',
      category: 'emote',
      rarity: 'common',
      previewUrl: '/cosmetics/dab.png',
      isFree: true,
      isEquipped: false,
    },
    {
      id: 'emote-floss',
      name: 'Floss Dance',
      description: 'Show off your moves',
      category: 'emote',
      rarity: 'rare',
      previewUrl: '/cosmetics/floss.png',
      isFree: true,
      isEquipped: false,
    },
    {
      id: 'cape-flame',
      name: 'Flame Cape',
      description: 'A cape of pure fire',
      category: 'cape',
      rarity: 'epic',
      previewUrl: '/cosmetics/flame-cape.png',
      isFree: false,
      isEquipped: false,
    },
    {
      id: 'particle-hearts',
      name: 'Heart Trail',
      description: 'Leave hearts wherever you go',
      category: 'particle',
      rarity: 'rare',
      previewUrl: '/cosmetics/hearts.png',
      isFree: true,
      isEquipped: false,
    },
  ] as Cosmetic[],
};
