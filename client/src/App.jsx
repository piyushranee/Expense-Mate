import React from 'react'
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom"
import Home from './pages/Dashboard/Home'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Income from './pages/Dashboard/Income'
import Expense from './pages/Dashboard/Expense'
import UserProvider from './context/userContext'
import {Toaster} from "react-hot-toast";
const App = () => {
  return (
    <UserProvider>
    <div>
      <Router>
      <Routes>
            <Route path="/" element={<Root/>}/>
            <Route path="/login" exact element={<Login/>}/>
            <Route path="/register" exact element={<Register/>}/>
            <Route path="/dashboard" exact element={<Home/>}/>
            <Route path="/income" exact element={<Income/>}/>
            <Route path="/expense" exact element={<Expense/>}/>
      
      </Routes>
      </Router>
    </div>
    <Toaster
          toastOptions={{
            className:"",
            style:{
              fontSize:'13px'
            },
          }}
    />
    </UserProvider>
  )
}

export default App;

const Root = ()=> {
   // Check if token exist in local Storage 
    const isAuthenticated =!!localStorage.getItem("token");
    // Redirect to dashboard if authenticated ,otherwise to login
    return isAuthenticated?(
      <Navigate to="/dashboard"/>
    ):(
      <Navigate to="/login" />
    );

};
