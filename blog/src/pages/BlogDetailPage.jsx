import React from "react";
import { Link, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getPostsId } from "../api/posts";
import formatDate from "../helper.js";

function BlogDetailPage() {
  
  // Extract ID of the clicked post
  const { blogId } = useParams({ strict: false });

  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["post", blogId],
    queryFn: () => getPostsId(blogId),
  });
  
  if (isLoading) {
    return (
      <div className="flex gap-6 flex-wrap justify-center my-10">
        <span className="loading loading-bars loading-xs"></span>
        <span className="loading loading-bars loadin  g-md"></span>
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center my-10">
        <p className="text-red-700 text-2xl">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <article className="max-w-3xl mx-auto">
        <Link to="/" className="btn btn-primary mb-4">
          Back
        </Link>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="mb-4">{formatDate(post.createdAt)}</p>
        <div className="prose lg:prose-xl">
          <p className="text-justify">{post.content}</p>
        </div>
      </article>
    </div>
  );
}

export default BlogDetailPage;
