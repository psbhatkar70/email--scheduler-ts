import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseclient';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 1. We do NOT call exchangeCodeForSession manually.
    // 2. We just listen for the client to tell us it's done.
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      
      if (event === 'SIGNED_IN') {
        // Success: The auto-exchange worked.
        // The token is now in local storage.
        navigate('/'); 
      }
      
      if (event === 'SIGNED_OUT') {
        // Optional: If for some reason it fails completely, redirect to login
        // But be careful not to redirect too early while it's still loading
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  return <div>Completing sign up...</div>;
};

export default AuthCallback;