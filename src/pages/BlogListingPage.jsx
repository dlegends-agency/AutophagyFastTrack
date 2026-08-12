import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BlogCard from '../components/BlogCard'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { blogPosts } from '../data/blogPosts'
import { pageMeta } from '../data/pageMeta'
import { blogListingSchema } from '../data/schema'
import './BlogPages.css'
import '../components/Blog.css'

export default function BlogListingPage() {
  return (
    <>
      <PageMeta {...pageMeta.blog} />
      <JsonLd data={blogListingSchema(blogPosts)} />
      <Header />
      <div className="blog-page">
        <section className="blog-page-hero">
          <div className="container">
            <span className="section-label">Fast Smart. Heal Better.</span>
            <h1>All Blog Posts</h1>
            <p>
              Science-backed guides, fasting tips, and wellness insights to help you fast smarter.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="blog-page-grid">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="blog-post-nav">
            <Link to="/">← Back to homepage</Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
