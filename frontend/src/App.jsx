import './App.css'
import Navbar from './components/navbar/navbar';
import Home from './components/home/home';
import PostEditor from './components/editor/editor';
import SignupPage from './components/loginSignup/signup';
import LoginPage from './components/loginSignup/login';
import UserProfile from './components/userProfile/userProfile';
import PrivateRoute from './auth/auth';
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

function App() {
  const userExample = {
  name: "Jane Doe",
  email: "jane@example.com",
  photo: "https://i.pravatar.cc/150?img=3",
};

const postsExample = [
  {
    id: 1,
    content: "<p>This is my first post! <img src='https://images.unsplash.com/photo-1755127761414-c4f552bb3549?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8' alt='random' /></p>",
  },
  {
    id: 2,
    content: "<p>Hello, welcome to my profile page.</p>",
  },
];

// Usage: <UserProfile initialUser={userExample} initialPosts={postsExample} />

  return (
    <>
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path='/home' element={
          <Home />
        }/>
        <Route path='/post' element={
          <PostEditor />
        }/>
        <Route path='/signup' element={
          <SignupPage />
        }/>
        <Route path='/login' element={
          <LoginPage />
        }/>
        <Route path='/profile' element={
          <UserProfile />
        }/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
