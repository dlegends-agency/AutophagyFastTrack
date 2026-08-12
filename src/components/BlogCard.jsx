import { Link } from 'react-router-dom'
import './Blog.css'

export default function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="blog-card scroll-reveal-item">
      <div className="blog-image-wrap">
        <img src={post.image} alt={post.imageAlt} className="blog-image" loading="lazy" />
        <span className="blog-tag">{post.tag}</span>
      </div>
      <div className="blog-body">
        <div className="blog-meta">
          <span>{post.readTime}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="blog-read-more">
          Read article
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}
