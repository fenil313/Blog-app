import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { likeToggled } from '../features/posts/postsSlice';
import { useSocial } from '../context/SocialContext';
import { Heart, MessageCircle, Send, Edit3, Bookmark } from 'lucide-react';

const Home = () => {
  const { filteredPosts } = useSocial();
  const dispatch = useDispatch();

  return (
    /* Increased width from 380px to 480px for a more "Pro" feel */
    <div className="max-w-[480px] mx-auto pt-4 pb-20 px-2 sm:px-0">
      {filteredPosts.length > 0 ? (
        <div className="space-y-10"> {/* More breathing room between posts */}
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              
              {/* Top Bar - Scaled up padding and text */}
              <div className="flex justify-between items-center p-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-black text-white">
                    {post.title.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900 tracking-tight">#{post.title}</span>
                    <span className="text-[10px] text-gray-400 font-medium">Original Post</span>
                  </div>
                </div>
                <Link to={`/edit/${post.id}`} className="text-gray-400 hover:text-indigo-600 p-1">
                  <Edit3 size={18} />
                </Link>
              </div>

              {/* Media Container - Aspect ratio ensures it grows with width */}
              <div className="aspect-square w-full overflow-hidden bg-gray-50 border-y border-gray-50">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  alt={post.title} 
                />
              </div>

              {/* Interaction Bar - Larger Icons for better tap targets */}
              <div className="flex justify-between items-center px-4 pt-4">
                <div className="flex gap-5">
                  <button onClick={() => dispatch(likeToggled(post.id))} className="active:scale-125 transition-transform">
                    <Heart 
                      size={26} 
                      className={post.isLiked ? "fill-red-500 text-red-500" : "text-gray-800"} 
                    />
                  </button>
                  <Link to={`/post/${post.id}`} className="text-gray-800">
                    <MessageCircle size={26} />
                  </Link>
                  <Send size={26} className="text-gray-800" />
                </div>
                <Bookmark size={26} className="text-gray-800" />
              </div>

              {/* Text Area - Increased font size to text-sm (14px) */}
              <div className="px-4 mt-3 pb-5 space-y-2">
                <p className="text-sm font-extrabold text-gray-900">
                  {post.likes.toLocaleString()} likes
                </p>
                
                <div className="text-sm leading-snug">
                  <span className="font-bold mr-2">#{post.title}</span>
                  <span className="text-gray-700 font-normal">{post.content}</span>
                </div>

                <Link 
                  to={`/post/${post.id}`} 
                  className="text-gray-400 text-xs font-semibold mt-2 block tracking-tight"
                >
                  View all {post.comments?.length || 0} comments
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 animate-pulse">
          <p className="text-xs font-bold text-gray-300 tracking-[0.2em]">NO POSTS FOUND</p>
        </div>
      )}
    </div>
  );
};
 
export default Home;