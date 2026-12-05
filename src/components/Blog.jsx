import { Link } from "react-router-dom";
import { getAllPosts } from "../lib/posts";
import PostCard from "./PostCard";

const PREVIEW = 2;

export default function Blog() {
  const posts = getAllPosts();

  const preview   = posts.slice(0, PREVIEW);

  return (
    <section id="blog" className="py-28">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <p className="section-label">Writing</p>
            <h2 className="section-title">Blog</h2>
            <p className="section-subtitle">
              Thoughts on AI, data science, and things worth sharing.
            </p>
          </div>
          {posts.length > PREVIEW && (
            <Link to="/blog" className="btn btn-outline shrink-0">
              View all posts
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 border border-dashed border-border rounded-2xl text-center">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-faint">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
            <p className="text-muted text-sm">No posts yet — check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {preview.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {/* {remaining > 0 && (
          <p className="text-center text-sm text-faint mt-8">
            +{remaining} more post{remaining !== 1 ? "s" : ""} on the{" "}
            <Link to="/blog" className="text-accent hover:underline underline-offset-4">
              full list
            </Link>
          </p>
        )} */}
      </div>
    </section>
  );
}
