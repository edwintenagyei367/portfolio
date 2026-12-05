import { Link } from "react-router-dom";
import { getAllPosts } from "../lib/posts";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AllPosts() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-svh">
        <div className="container">
          {/* Back link */}
          <Link
            to="/#blog"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200 mb-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </Link>

          {/* Header */}
          <div className="mb-14">
            <p className="section-label">Writing</p>
            <h1 className="section-title">All Posts</h1>
            {/* <p className="section-subtitle">
              {posts.length} post{posts.length !== 1 ? "s" : ""}, sorted newest first.
            </p> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
