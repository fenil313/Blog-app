import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './components/Layout';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import PostForm from './components/PostForm';
import EditPost from './pages/EditPost';

function App() {
  return (
    <Router>
      <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="create" element={<div className="pt-6"><PostForm /></div>} />
          <Route path="edit/:id" element={<EditPost />} />
          <Route path="post/:id" element={<PostDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;