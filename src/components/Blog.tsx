const posts = [
  {
    tag: 'Development',
    tagColor: 'hsl(12,80%,92%)',
    tagText: 'hsl(12,76%,45%)',
    emoji: '🧠',
    bg: 'hsl(12,80%,92%)',
    title: '10 Signs Your Toddler\'s Language Development Is On Track',
    excerpt: 'Language milestones can be tricky to track. Here\'s what to expect and when to seek help.',
    date: 'June 5, 2026',
    readTime: '5 min read',
  },
  {
    tag: 'Parenting',
    tagColor: 'hsl(168,50%,92%)',
    tagText: 'hsl(168,45%,35%)',
    emoji: '💤',
    bg: 'hsl(168,50%,92%)',
    title: 'The Science Behind Your Child\'s Sleep: Why Routines Matter',
    excerpt: 'New research shows consistent bedtime routines improve cognitive development and emotional regulation.',
    date: 'June 2, 2026',
    readTime: '4 min read',
  },
  {
    tag: 'Activities',
    tagColor: 'hsl(280,65%,93%)',
    tagText: 'hsl(280,60%,45%)',
    emoji: '🎨',
    bg: 'hsl(280,65%,93%)',
    title: '15 Sensory Play Ideas That Boost Brain Development',
    excerpt: 'Simple, mess-friendly activities that strengthen neural connections during the critical 0-6 window.',
    date: 'May 28, 2026',
    readTime: '6 min read',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 lg:px-10" style={{ background: 'hsl(40,33%,98%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-3"
              style={{ background: 'hsl(280,65%,93%)', color: 'hsl(280,60%,45%)' }}>
              📝 Blog
            </div>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ color: 'hsl(20,14%,15%)' }}>
              Latest from{' '}
              <span style={{ color: 'hsl(280,60%,65%)' }}>Blog</span>
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1.5 font-bold text-sm transition-colors hover:underline"
            style={{ color: 'hsl(12,76%,61%)' }}>
            View all posts →
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map(post => (
            <article
              key={post.title}
              className="group bg-white rounded-3xl overflow-hidden border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              style={{ borderColor: 'hsl(40,20%,88%)', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}
            >
              {/* Thumbnail */}
              <div className="h-44 flex items-center justify-center text-6xl"
                style={{ background: post.bg }}>
                {post.emoji}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ background: post.tagColor, color: post.tagText }}>
                    {post.tag}
                  </span>
                  <span className="text-xs" style={{ color: 'hsl(20,10%,55%)' }}>{post.readTime}</span>
                </div>
                <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-[hsl(12,76%,61%)] transition-colors"
                  style={{ color: 'hsl(20,14%,15%)' }}>
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'hsl(20,10%,50%)' }}>
                  {post.excerpt}
                </p>
                <p className="text-xs font-semibold" style={{ color: 'hsl(20,10%,60%)' }}>{post.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
