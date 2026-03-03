import { createSlice, nanoid } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: JSON.parse(localStorage.getItem('insta_v4_db')) || [] },
  reducers: {
    postAdded: (state, action) => {
      state.items.unshift({ 
        id: nanoid(), likes: 0, comments: [], isLiked: false, 
        date: new Date().toLocaleDateString(), ...action.payload 
      });
      localStorage.setItem('insta_v4_db', JSON.stringify(state.items));
    },
    postUpdated: (state, action) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.items[index] = { ...state.items[index], ...action.payload };
      localStorage.setItem('insta_v4_db', JSON.stringify(state.items));
    },
    postDeleted: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      localStorage.setItem('insta_v4_db', JSON.stringify(state.items));
    },
    likeToggled: (state, action) => {
      const post = state.items.find(p => p.id === action.payload);
      if (post) {
        post.isLiked = !post.isLiked;
        post.likes += post.isLiked ? 1 : -1;
      }
      localStorage.setItem('insta_v4_db', JSON.stringify(state.items));
    },
    commentAdded: (state, action) => {
      const { postId, text } = action.payload;
      const post = state.items.find(p => p.id === postId);
      if (post) post.comments.push({ id: nanoid(), text });
      localStorage.setItem('insta_v4_db', JSON.stringify(state.items));
    }
  }
});

export const { postAdded, postUpdated, postDeleted, likeToggled, commentAdded } = postsSlice.actions;
export default postsSlice.reducer;