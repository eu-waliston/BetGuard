import React from "react";
import { Routes, Route } from "react-router-dom";

//AUTH
import Login from "../components/Auth/Login";
import Register from "../components/Auth/Register";
import Recover from "../components/Auth/Recover";

//USER
import HomeUserPage from "../pages/User/HomeUserPage";
import KeysUserPage from "../pages/User/KeysUserPage";
import ActivitiesUserPage from "../pages/User/ActivitiesUserPage";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/jogo-seguro-ai/register" element={<Register />} />
        <Route path="/jogo-seguro-ai/recover" element={<Recover />} />
        <Route path="/jogo-seguro-ai/user-home-page" element={<HomeUserPage />} />
        <Route path="/jogo-seguro-ai/user-keys-page" element={<KeysUserPage />} />
        <Route path="/jogo-seguro-ai/user-activities-page" element={<ActivitiesUserPage />} />
    </Routes>
  );
};


export default AllRoutes;
