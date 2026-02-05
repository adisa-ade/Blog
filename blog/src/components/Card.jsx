import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { getPosts } from "../api/posts";

// Blog Card
function Card() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });
  if (isLoading)
    return (
      <div className="flex gap-6 flex-wrap justify-center my-10">
        <span className="loading loading-bars loading-xs"></span>
        <span className="loading loading-bars loading-md"></span>
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );
  if (error)
    return (
      <div className="my-10 text-center">
        <p className="text-red-700 text-2xl">{error.message}</p>
      </div>
    );
  return (
    <div className="flex gap-6 flex-wrap justify-center my-10">
      {data.map((post) => (
        <div className="card bg-base-100 w-96 shadow-sm" key={post.id}>
          <div className="card-body">
            <h2 className="card-title">{post.title}</h2>
            <p>{post.excerpt ?? "No excerpt available"}</p>
            <div className="card-actions justify-end">
              <Link to={`/blog/${post.id}`} className="btn btn-primary">
                Read more
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
