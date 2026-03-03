export const loadState = () => {
  try {
    const saved = localStorage.getItem('blog_data');
    return saved ? JSON.parse(saved) : undefined;
  } catch (e) { return undefined; }
};

export const saveState = (state) => {
  localStorage.setItem('blog_data', JSON.stringify(state));
};