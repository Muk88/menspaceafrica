import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useContent } from '../lib/content'
import { formatDate } from '../lib/api'
import { Button, Eyebrow } from '../components/ui'

export default function StoryPage() {
  const { id } = useParams()
  const { stories } = useContent()
  const story = stories.find((s) => s.id === id && s.published)

  if (!story) {
    return (
      <section className="container-x grid min-h-[70vh] place-items-center pt-32 text-center">
        <div>
          <h1 className="text-7xl">Story not found</h1>
          <p className="mt-4 text-stone">It may have been moved or unpublished.</p>
          <Button to="/" className="mt-8">Back home</Button>
        </div>
      </section>
    )
  }

  return (
    <article className="pb-24 pt-32">
      <div className="container-x max-w-3xl">
        <Link to="/#stories" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline">
          <ArrowLeft size={16} /> All stories
        </Link>
        <div className="mt-6"><Eyebrow>{formatDate(story.date)}</Eyebrow></div>
        <h1 className="mt-3 text-5xl font-bold sm:text-7xl">{story.title}</h1>
        {story.image && (
          <img src={story.image} alt="" className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover object-[50%_25%] shadow-xl" />
        )}
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-charcoal">
          {story.body.split(/\n{2,}/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  )
}
