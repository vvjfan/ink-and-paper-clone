import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import porchHero from '../assets/porch-hero.png'
import type { PageContent } from '../data/studioData'
import { PorchPreviewCards } from './PorchPreviewCards'
import { StudioIcon } from './StudioIcon'

interface CenterEditorialProps {
  page: PageContent
  onPrimaryAction: () => void
  onSecondaryAction: () => void
}

export function CenterEditorial({
  page,
  onPrimaryAction,
  onSecondaryAction,
}: CenterEditorialProps) {
  return (
    <main className="center-pane" id="top">
      {page.hasHeroArtwork && (
        <div className="hero-artwork">
          <img
            src={porchHero}
            alt="Dithered monochrome illustration of four Adirondack chairs around a campfire"
            className="hero-artwork__img"
          />
        </div>
      )}

      <div className="editorial-body">
        <div className="breadcrumb">
          <StudioIcon name={page.icon} size={14} />
          <span>{page.breadcrumb}</span>
        </div>

        <h1 className="editorial-title">{page.title}</h1>

        <div className="cta-row">
          <button
            type="button"
            className="btn-primary"
            onClick={onPrimaryAction}
          >
            <span>{page.primaryCtaLabel}</span>
            <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={onSecondaryAction}
          >
            <GithubLogo size={14} weight="regular" aria-hidden="true" />
            <span>{page.secondaryCtaLabel}</span>
          </button>
        </div>

        <dl className="metadata-strip" aria-label="Project metadata">
          <div className="metadata-cell">
            <dt className="metadata-cell__label">Date</dt>
            <dd className="metadata-cell__value">{page.metadata.date}</dd>
          </div>
          <div className="metadata-cell">
            <dt className="metadata-cell__label">Type</dt>
            <dd className="metadata-cell__value">{page.metadata.type}</dd>
          </div>
          <div className="metadata-cell">
            <dt className="metadata-cell__label">Version</dt>
            <dd className="metadata-cell__value metadata-cell__value--num">
              {page.metadata.version}
            </dd>
          </div>
          <div className="metadata-cell">
            <dt className="metadata-cell__label">Platform</dt>
            <dd className="metadata-cell__value">{page.metadata.platform}</dd>
          </div>
        </dl>

        <div className="editorial-prose">
          <div className="editorial-prose__col">
            {page.leftColumn.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="editorial-prose__col">
            {page.rightColumn.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {page.hasPreviewCards && <PorchPreviewCards />}
      </div>
    </main>
  )
}
