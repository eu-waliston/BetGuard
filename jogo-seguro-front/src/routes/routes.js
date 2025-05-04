import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

//LOADER
import FancyLoader from './loader/FancyLoader';

//AUTH
const Login = React.lazy(() => import("../components/Auth/Login"));
const Register = React.lazy(() => import("../components/Auth/Register"));
const Recover = React.lazy(() => import("../components/Auth/Recover"));

//USER
const HomeUserPage = React.lazy(() => import("../pages/User/HomeUserPage"));
const KeysUserPage = React.lazy(() => import("../pages/User/KeysUserPage"));
const ActivitiesUserPage = React.lazy(() => import("../pages/User/ActivitiesUserPage"));

//ADMIN
const HomeAdminPage = React.lazy(() => import("../pages/Admin/HomeAdminPage"));
const ActivitiesAdminPage = React.lazy(() => import("../pages/Admin/ActivitiesAdminPage"));
const UserManagementAdminPage = React.lazy(() => import("../pages/Admin/UserManagementAdminPage"));
const KeyManagementAdminPage = React.lazy(() => import("../pages/Admin/KeyManagementAdminPage"));



const AllRoutes = () => {
  return (
    <Suspense fallback={<FancyLoader />}>
      <Routes>
        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/jogo-seguro-ai/register" element={<Register />} />
        <Route path="/jogo-seguro-ai/recover" element={<Recover />} />

        {/* USER */}
        <Route path="/jogo-seguro-ai/user-home-page" element={<HomeUserPage />} />
        <Route path="/jogo-seguro-ai/user-keys-page" element={<KeysUserPage />} />
        <Route path="/jogo-seguro-ai/user-activities-page" element={<ActivitiesUserPage />} />

        {/* ADMIN */}
        <Route path="/jogo-seguro-ai/admin-home-page" element={<HomeAdminPage />} />
        <Route path="/jogo-seguro-ai/admin-activities-page" element={<ActivitiesAdminPage />} />
        <Route path="/jogo-seguro-ai/admin-user-management-page" element={<UserManagementAdminPage />} />
        <Route path="/jogo-seguro-ai/admin-key-management-page" element={<KeyManagementAdminPage />} />
      </Routes>
    </Suspense>
  );
};


export default AllRoutes;
