import {
  Bird,
  BookOpen,
  Campfire,
  Devices,
  FilmStrip,
  Globe,
  GridFour,
  House,
  Image,
  PersonSimpleSki,
  PuzzlePiece,
  ShootingStar,
  Star,
  TreeEvergreen,
} from '@phosphor-icons/react'
import type { IconKey } from '../data/studioData'

interface StudioIconProps {
  name: IconKey
  size?: number
}

export function StudioIcon({ name, size = 14 }: StudioIconProps) {
  switch (name) {
    case 'house':
      return <House size={size} weight="regular" aria-hidden="true" />
    case 'image':
      return <Image size={size} weight="regular" aria-hidden="true" />
    case 'puzzle':
      return <PuzzlePiece size={size} weight="regular" aria-hidden="true" />
    case 'campfire':
      return <Campfire size={size} weight="regular" aria-hidden="true" />
    case 'globe':
      return <Globe size={size} weight="regular" aria-hidden="true" />
    case 'film':
      return <FilmStrip size={size} weight="regular" aria-hidden="true" />
    case 'star':
      return <Star size={size} weight="regular" aria-hidden="true" />
    case 'book':
      return <BookOpen size={size} weight="regular" aria-hidden="true" />
    case 'devices':
      return <Devices size={size} weight="regular" aria-hidden="true" />
    case 'grid':
      return <GridFour size={size} weight="regular" aria-hidden="true" />
    case 'bird':
      return <Bird size={size} weight="regular" aria-hidden="true" />
    case 'shooting-star':
      return <ShootingStar size={size} weight="regular" aria-hidden="true" />
    case 'ski':
      return <PersonSimpleSki size={size} weight="regular" aria-hidden="true" />
    case 'tree':
      return <TreeEvergreen size={size} weight="regular" aria-hidden="true" />
  }
}
