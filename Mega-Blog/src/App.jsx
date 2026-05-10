import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux';
import AuthService from './Appwrite/auth';
import service from './Appwrite/config';
import './App.css';
import { login, logout } from "./Store/AuthSlice";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    AuthService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  if (loading) {
    return (
      <div className='min-h-sc'>
        <h1>welcome to MEGA-BLOG</h1>
      </div>
    )
  }

  return null;
}

export default App
