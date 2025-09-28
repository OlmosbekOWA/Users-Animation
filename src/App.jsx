import React from "react";
import { Routes, Route } from "react-router-dom";
import SignUp from "./modules/auth/index";
import Register from "./modules/signIn/index";
import Home from "./modules/home";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<SignUp />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      
    </Routes>
  );
};

export default App;
