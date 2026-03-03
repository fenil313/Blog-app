import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useSocial } from '../context/SocialContext';
import { commentAdded } from '../features/posts/postsSlice';
import { Send } from 'lucide-react';

const PostDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { setActivePostId } = useSocial();
  const post = useSelector(state => state.posts.items.find(p => p.id === id));

  useEffect(() => {
    setActivePostId(id);
    return () => setActivePostId(null);
  }, [id, setActivePostId]);

  if (!post) return <div className="p-20 text-center">Post not found.</div>;

  return (
    <div className="flex flex-col md:flex-row bg-white border rounded-lg h-[600px] overflow-hidden">
      <div className="md:w-3/5 bg-black flex items-center"><img src={post.image} className="w-full" /></div>
      <div className="md:w-2/5 flex flex-col">
        <div className="p-4 border-b font-bold">#{post.title}</div>
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          <p className="text-sm italic text-gray-600 border-b pb-2">{post.content}</p>
          {post.comments.map(c => (
            <div key={c.id} className="text-sm animate-in fade-in"><span className="font-bold mr-2">guest</span>{c.text}</div>
          ))}
        </div>
        <form className="p-4 border-t flex gap-2" onSubmit={(e) => {
          e.preventDefault();
          if(e.target.c.value) {
            dispatch(commentAdded({ postId: post.id, text: e.target.c.value }));
            e.target.reset();
          }
        }}>
          <input name="c" className="flex-1 outline-none text-sm" placeholder="Add a comment..." />
          <button className="text-blue-500 font-bold"><Send size={18}/></button>
        </form>
      </div>
    </div>
  );
};

export default PostDetail;