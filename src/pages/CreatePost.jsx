import React from 'react';
import PostForm from '../components/PostForm';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft size={18} /> <span>Back to Feed</span>
      </button>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Story</h1>
      <PostForm />
    </div>
  );
};

export default CreatePost;