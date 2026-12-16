import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArticleContent } from '@/components/articles/ArticleContent'
import { getArticleBySlugFn } from '@/data/queries'
import { buildHead } from '@/lib/seo'
import type { Profile } from '@/payload-types'

function nonEmpty(value?: string | null) {
  return value?.trim() ? value : undefined
}

export const Route = createFileRoute('/_frontend/articles/$slug')({
  loader: async ({ params }) => {
    const article = await getArticleBySlugFn({ data: params.slug })
    if (!article) {
      throw notFound()
    }

    return article
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return {}

    const profile = match.context.profile as Partial<Profile> | null | undefined
    const mainImage = typeof loaderData.mainImage === 'object' ? loaderData.mainImage : null

    return buildHead({
      title: nonEmpty(loaderData.seo?.title) ?? loaderData.title,
      description: nonEmpty(loaderData.seo?.description) ?? nonEmpty(loaderData.excerpt) ?? loaderData.title,
      path: `/articles/${loaderData.slug}`,
      siteName: profile?.name,
      type: 'article',
      image: mainImage?.url ?? undefined,
    })
  },
  component: ArticlePage,
})

function ArticlePage() {
  const article = Route.useLoaderData()

  return <ArticleContent article={article} />
}
