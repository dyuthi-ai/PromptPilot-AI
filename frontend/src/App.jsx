import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ChangePassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import ResumeAI from "./pages/ResumeAi";
import EmailAI from "./pages/EmailAi";
import BlogAI from "./pages/BlogAi";
import BusinessAI from "./pages/BusinessAi";
import InterviewAI from "./pages/InterviewAi";
import PromptOptimizer from "./pages/PromptOptimizer";
import PromptLibrary from "./pages/PromptLibrary";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";


function App() {
  return (
    <BrowserRouter>
      <Routes>

<Route path="/" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route
  path="/change-password"
  element={<ChangePassword />}
/>
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/chat"
  element={
    <ProtectedRoute>
      <Chat />
    </ProtectedRoute>
  }
/>

<Route
  path="/resume"
  element={
    <ProtectedRoute>
      <ResumeAI />
    </ProtectedRoute>
  }
/>

<Route path="/email"
 element={
   <ProtectedRoute> 
    <EmailAI />
    </ProtectedRoute>
 }/>

<Route path="/blog" 
element={
   <ProtectedRoute> 
<BlogAI />
</ProtectedRoute>
} />

<Route path="/business" 
element={
   <ProtectedRoute> 
<BusinessAI />
</ProtectedRoute>
} />

<Route path="/interview" 
element={
   <ProtectedRoute> 
    <InterviewAI  />
    </ProtectedRoute>
  } />

<Route path="/optimizer" 
element={
   <ProtectedRoute> 
<PromptOptimizer />
</ProtectedRoute>
} />

<Route path="/library"
 element={
   <ProtectedRoute> 
 <PromptLibrary />
 </ProtectedRoute>
} />



</Routes>
    </BrowserRouter>
  );
}

export default App;