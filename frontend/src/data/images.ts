export interface DummyUser {
  name: string
  role: string
  avatarUrl: string
}

export interface DummyVessel {
  name: string
  heroImageUrl: string
  status: string
  location: string
  eta: string
}

export interface DummyRouteMap {
  imageUrl: string
  from: string
  to: string
}

export const dummyUser: DummyUser = {
  name: 'Ir. Hadi Prasetyo',
  role: 'Lead Naval Architect',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
}

export const dummyActiveVessel: DummyVessel = {
  name: 'MV Kota Hidayah',
  heroImageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1280&h=400&fit=crop',
  status: 'In Construction',
  location: 'PT PAL Indonesia • Dry Dock A',
  eta: '52h 30m',
}

export const dummyRouteMap: DummyRouteMap = {
  imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=320&fit=crop',
  from: 'Perak Shipyard',
  to: 'Tanjung Priok Port',
}

export const dummyFleetImages: Record<string, string> = {
  'MV Kota Hidayah': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=96&h=96&fit=crop',
  'MV Pelita Suarantara': 'https://images.unsplash.com/photo-1567894340315-735d78c491bf?w=96&h=96&fit=crop',
  'MV Samudra Jaya': 'https://images.unsplash.com/photo-1494412575833-34d2fa6ce4db?w=96&h=96&fit=crop',
  'MV Dahai Express': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=96&h=96&fit=crop',
}

export const dummyConstructionImages: Record<string, string> = {
  welding: 'https://images.unsplash.com/photo-1565034957450-e57f8e4f8b7d?w=600&h=400&fit=crop',
  blueprint: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
  assembly: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
  drydock: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=600&h=400&fit=crop',
  crew: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=400&fit=crop',
}