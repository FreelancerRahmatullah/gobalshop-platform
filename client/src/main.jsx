import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.jsx';
import { AppProvider } from './context/AppContext.jsx';
import './index.css';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '746926412415-kblkl6ecr46uj0cuq5fhv7o28co6j8qv.apps.googleusercontent.com';


ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <AppProvider>
      <App />
    </AppProvider>
  </GoogleOAuthProvider>
);
