import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { postAdded, postUpdated, postDeleted } from '../features/posts/postsSlice';
import { toast } from 'react-toastify';
import { Camera, Check, Trash2 } from 'lucide-react';

const PostForm = ({ existingPost }) => {
  const [data, setData] = useState({
    title: existingPost?.title || '',
    content: existingPost?.content || '',
    image: existingPost?.image || ''
  });
  const fileRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setData({ ...data, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (existingPost) {
      dispatch(postUpdated({ id: existingPost.id, ...data }));
      toast.info("Post updated successfully!");
    } else {
      dispatch(postAdded(data));
      toast.success("New post shared!");
    }
    navigate('/');
  };

  const handleDelete = () => {
    if (window.confirm("Delete permanently?")) {
      dispatch(postDeleted(existingPost.id));
      toast.error("Post removed.");
      navigate('/');
    }
  };

  return (
    <div className="max-w-[400px] mx-auto space-y-4">
      <div onClick={() => fileRef.current.click()} className="aspect-square bg-gray-50 border-2 border-dashed rounded-2xl overflow-hidden cursor-pointer relative flex items-center justify-center">
        {data.image ? <img src={data.image} className="w-full h-full object-cover" /> : <Camera className="text-gray-300" size={40}/>}
        <input type="file" hidden ref={fileRef} onChange={handleFile} />
      </div>
      <input className="w-full p-3 bg-gray-100 rounded-xl text-sm font-bold border-none outline-none" placeholder="Title" value={data.title} onChange={e => setData({...data, title: e.target.value})} required />
      <textarea className="w-full p-3 bg-gray-100 rounded-xl text-sm h-24 resize-none border-none outline-none" placeholder="Caption..." value={data.content} onChange={e => setData({...data, content: e.target.value})} required />
      <button onClick={handleSubmit} className="w-full p-3 bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2">
        <Check size={14}/> {existingPost ? "Update Post" : "Share Now"}
      </button>
      {existingPost && (
        <button onClick={handleDelete} className="w-full p-3 text-red-500 hover:bg-red-50 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
          <Trash2 size={14}/> Delete Forever
        </button>
      )}
    </div>
  );
};

export default PostForm;