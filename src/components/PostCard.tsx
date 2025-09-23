import React from "react";
import type { Post } from "../data/posts";

type Props = {
  post: Post;
};

const PostCard: React.FC<Props> = ({ post }) => {
  return (
    <div className="rounded-xl border border-gray-300 bg-white shadow hover:shadow-lg transition-transform hover:scale-105 overflow-hidden">
      {/* Embedded LinkedIn Post */}
      <iframe
        src={post.embedUrl}
        height="300"
        width="100%"
        frameBorder="0"
        allowFullScreen
        title={`Post ${post.id}`}
        className="w-full"
      ></iframe>

      {/* Clickable footer */}
      <div className="p-3 text-center bg-gray-100">
        <a
          href={post.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-semibold hover:underline"
        >
          View on LinkedIn
        </a>
      </div>
    </div>
  );
};

export default PostCard;

