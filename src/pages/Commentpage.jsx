import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { commentAdded, likeToggled } from '../features/posts/postsSlice';
import { Heart, Send, ArrowLeft, User } from 'lucide-react';

const CommentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const post = useSelector(state => state.posts.items.find(p => p.id === id));
  const [text, setText] = useState('');

  if (!post) return <div className="p-20 text-center">Post not found.</div>;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(commentAdded({ postId: post.id, text }));
      setText('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex gap-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* Left: Content Card */}
      <div className="w-2/3 bg-white rounded-3xl overflow-hidden shadow-sm border">
        <img src={post.image} className="w-full h-[500px] object-cover" alt="Post" />
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-black">#{post.title}</h1>
            <button onClick={() => dispatch(likeToggled(post.id))} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50">
              <Heart size={20} className={post.isLiked ? "fill-red-500 text-red-500" : ""} />
              <span className="font-bold">{post.likes}</span>
            </button>
          </div>
          <p className="text-slate-600 leading-relaxed">{post.content}</p>
        </div>
      </div>

      {/* Right: Dedicated Comment Thread */}
      <div className="w-1/3 flex flex-col bg-white rounded-3xl border shadow-sm h-[700px]">
        <div className="p-6 border-b flex items-center justify-between">
          <h3 className="font-black text-lg">Comments</h3>
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-black"><ArrowLeft/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {post.comments.length === 0 && <p className="text-center text-slate-400 py-10">No comments yet.</p>}
          {post.comments.map(c => (
            <div key={c.id} className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                <User size={14} className="text-slate-400" />
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl rounded-tl-none flex-1">
                <p className="text-xs font-black text-blue-600 mb-1">{c.user || 'Guest'}</p>
                <p className="text-sm text-slate-700">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddComment} className="p-6 border-t bg-white rounded-b-3xl">
          <div className="relative">
            <input 
              className="w-full bg-slate-50 p-4 rounded-2xl pr-14 outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500" 
              placeholder="Write a comment..." 
              value={text} 
              onChange={e => setText(e.target.value)}
            />
            <button className="absolute right-2 top-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg hover:scale-105 transition-all">
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommentPage;