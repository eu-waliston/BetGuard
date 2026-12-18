import React from "react";
import "./User.scss";

import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";
import UserDashboardChart from "../../components/Dashboards/UserDashboardChart";
import UserDashboard from "../../components/Dashboards/UserDashboard";
import { API_URL } from "../../config/api";

const HomeUserPage = () => {
    const username = localStorage.getItem("username") || "Usuário";

    return (
        <>
            <UserLeftMenu />
            <div className={"home__user__component"} id="home__user">
                <div className="welcome">
                    <h1>Bem-Vindo(a) <span style={{ color: '#f39300' }}>{username}</span>! Aqui está um resumo da sua ativida recente</h1>
                </div>
                <div className={"central-itens"}>
                    <h1>Atiivdades de apostas/depósitos</h1>
                    <UserDashboardChart />
                </div>

                <div className={"down-itens"}>
                    <h1>Históricos</h1>
                    <UserDashboard />
                </div>
                <a href={`${API_URL}/api/docs/`} target="_blank" rel="noopener noreferrer">
                    <button className={"docs-btn"}>Documentação</button>
                </a>
            </div>
        </>
    )
}

export default HomeUserPage;
