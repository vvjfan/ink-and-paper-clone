export function PorchPreviewCards() {
  return (
    <section className="preview-grid" aria-label="Porch dashboard previews">
      <div className="preview-card">
        <div className="preview-mock">
          <div className="preview-mock__top">
            <span>Porch · Morning view</span>
            <div className="preview-mock__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="preview-mock__rows">
            <div className="preview-mock__panel">
              <div className="preview-mock__line preview-mock__line--short" />
              <div className="preview-mock__line preview-mock__line--muted" />
              <div className="preview-mock__line preview-mock__line--muted" />
              <div className="preview-mock__line preview-mock__line--short" />
            </div>
            <div className="preview-mock__panel">
              <div className="preview-mock__line" />
              <div className="preview-mock__line preview-mock__line--muted" />
              <div className="preview-mock__line preview-mock__line--short" />
              <div className="preview-mock__line preview-mock__line--muted" />
            </div>
          </div>
        </div>
      </div>

      <div className="preview-card">
        <div className="preview-mock preview-mock--alt">
          <div className="preview-mock__top">
            <span>Team presence &amp; tasks</span>
            <div className="preview-mock__dots" aria-hidden="true">
              <span />
              <span />
            </div>
          </div>
          <div className="preview-mock__rows">
            <div className="preview-mock__panel">
              <div className="preview-mock__line" />
              <div className="preview-mock__line preview-mock__line--short" />
              <div className="preview-mock__line preview-mock__line--muted" />
              <div className="preview-mock__line preview-mock__line--muted" />
            </div>
            <div className="preview-mock__panel">
              <div className="preview-mock__line preview-mock__line--short" />
              <div className="preview-mock__line preview-mock__line--muted" />
              <div className="preview-mock__line" />
              <div className="preview-mock__line preview-mock__line--short" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
