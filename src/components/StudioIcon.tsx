import {
  AddressBook,
  Bird,
  BookOpen,
  Campfire,
  Devices,
  FilmStrip,
  FolderSimple,
  GameController,
  Globe,
  GridFour,
  House,
  Image,
  Palette,
  PersonSimpleSki,
  PuzzlePiece,
  ShootingStar,
  Star,
  Toolbox,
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
    case 'toolbox':
      return <Toolbox size={size} weight="regular" aria-hidden="true" />
    case 'folder':
      return <FolderSimple size={size} weight="regular" aria-hidden="true" />
    case 'palette':
      return <Palette size={size} weight="regular" aria-hidden="true" />
    case 'gamepad':
      return <GameController size={size} weight="regular" aria-hidden="true" />
    case 'address-book':
      return <AddressBook size={size} weight="regular" aria-hidden="true" />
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
