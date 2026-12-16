import * as stylex from '@stylexjs/stylex'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Link } from '@tanstack/react-router'
import type { Article, ArticleCategory, Media } from '@/payload-types'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

const styles = stylex.create({
  article: {
    maxWidth: '46rem',
    marginInline: 'auto',
    paddingInline: '1.5rem',
    paddingTop: { default: '3rem', '@media (min-width: 640px)': '4.5rem' },
    paddingBottom: '6rem',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '2.5rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    fontWeight: 500,
    color: 'var(--color-muted)',
    textDecorationLine: 'none',
    transitionProperty: 'color',
    transitionDuration: '150ms',
    ':hover': {
      color: 'var(--color-accent)',
    },
    ':focus-visible': {
      outline: '2px solid var(--color-accent)',
      outlineOffset: '4px',
      borderRadius: '0.25rem',
    },
  },
  header: {
    marginBottom: '2.5rem',
    paddingBottom: '2rem',
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--color-border)',
  },
  meta: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1.25rem',
  },
  category: {
    display: 'inline-block',
    paddingInline: '0.5rem',
    paddingBlock: '0.125rem',
    borderRadius: '0.25rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
    backgroundColor: 'var(--color-accent-soft)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.6875rem',
    fontWeight: 500,
    letterSpacing: '0.025em',
    textTransform: 'uppercase',
    color: 'var(--color-accent)',
  },
  metaText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    color: 'var(--color-muted)',
  },
  title: {
    margin: 0,
    fontSize: 'clamp(1.875rem, 1.35rem + 2vw, 2.75rem)',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.025em',
    color: 'var(--color-ink)',
    overflowWrap: 'break-word',
    textWrap: 'balance',
  },
  excerpt: {
    marginTop: '1.25rem',
    marginBottom: 0,
    fontSize: '1.0625rem',
    lineHeight: 1.65,
    color: 'var(--color-muted)',
    textWrap: 'pretty',
  },
  figure: {
    margin: 0,
    marginBottom: '2.5rem',
  },
  coverFrame: {
    marginBottom: '2.5rem',
    overflow: 'hidden',
    borderRadius: '0.75rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--color-border)',
    backgroundColor: 'var(--color-surface)',
  },
  coverFrameInFigure: {
    marginBottom: 0,
  },
  coverImage: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  },
  caption: {
    marginTop: '0.75rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    lineHeight: 1.5,
    color: 'var(--color-muted)',
    textAlign: 'center',
  },
})

function formatDate(value: string) {
  return new Intl.DateTimeFormat(getLocale(), {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(value))
}

function populatedCategories(article: Article): ArticleCategory[] {
  return (article.categories ?? []).filter((item): item is ArticleCategory => typeof item === 'object')
}

function ArticleCoverImage({ image }: { readonly image: Media }) {
  if (!image.url) return null

  const img = (
    <img
      src={image.url}
      alt={image.alt}
      width={image.width ?? undefined}
      height={image.height ?? undefined}
      fetchPriority="high"
      {...stylex.props(styles.coverImage)}
    />
  )

  if (image.caption) {
    return (
      <figure {...stylex.props(styles.figure)}>
        <div {...stylex.props(styles.coverFrame, styles.coverFrameInFigure)}>{img}</div>
        <figcaption {...stylex.props(styles.caption)}>{image.caption}</figcaption>
      </figure>
    )
  }

  return <div {...stylex.props(styles.coverFrame)}>{img}</div>
}

export function ArticleContent({ article }: { readonly article: Article }) {
  const categories = populatedCategories(article)
  const coverImage = typeof article.mainImage === 'object' ? article.mainImage : null
  const readingTime = typeof article.readingTime === 'number' && article.readingTime > 0 ? article.readingTime : null

  const hasMeta = categories.length > 0 || Boolean(article.publishedAt) || readingTime !== null

  return (
    <article {...stylex.props(styles.article)}>
      <Link to="/" {...stylex.props(styles.backLink)}>
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        {m.pages_article_back_home()}
      </Link>

      <header {...stylex.props(styles.header)}>
        {hasMeta && (
          <div {...stylex.props(styles.meta)}>
            {categories.map((category) => (
              <span key={category.id} {...stylex.props(styles.category)}>
                {category.title}
              </span>
            ))}
            {article.publishedAt && (
              <time dateTime={article.publishedAt} {...stylex.props(styles.metaText)}>
                {formatDate(article.publishedAt)}
              </time>
            )}
            {readingTime !== null && (
              <span {...stylex.props(styles.metaText)}>
                {m.pages_article_reading_time({ minutes: String(readingTime) })}
              </span>
            )}
          </div>
        )}

        <h1 {...stylex.props(styles.title)}>{article.title}</h1>
        {article.excerpt && <p {...stylex.props(styles.excerpt)}>{article.excerpt}</p>}
      </header>

      {coverImage && <ArticleCoverImage image={coverImage} />}

      <div className="prose prose-article">
        <RichText data={article.body} />
      </div>
    </article>
  )
}
