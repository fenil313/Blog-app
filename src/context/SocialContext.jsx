import React, { createContext, useContext, useState } from 'react';
import { useSelector } from 'react-redux';

const SocialContext = createContext();

export const SocialProvider = ({ children }) => {
  const posts = useSelector((state) => state.posts.items);
  const [activePostId, setActivePostId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activePost = posts.find(p => p.id === activePostId);
  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SocialContext.Provider value={{ 
      activePost, setActivePostId, searchQuery, setSearchQuery, filteredPosts 
    }}>
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => useContext(SocialContext);