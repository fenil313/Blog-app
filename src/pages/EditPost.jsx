import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PostForm from '../components/PostForm';
import { ArrowLeft } from 'lucide-react';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = useSelector(state => state.posts.items.find(p => p.id === id));

  if (!post) return <div className="text-center p-20 font-bold">Post not found.</div>;

  return (
    <div className="max-w-xl mx-auto">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 font-bold text-slate-400 hover:text-blue-600">
        <ArrowLeft size={18}/> Back to Feed
      </button>
      <div className="bg-white p-8 rounded-[2rem] border shadow-sm">
        <h2 className="text-2xl font-black mb-6">Edit Your Story</h2>
        <PostForm existingPost={post} />
      </div>
    </div>
  );
};

export default EditPost;