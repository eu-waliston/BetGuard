import React, { useState } from "react";
import "./LeftMenuUser.scss";
import { Link, useLocation } from "react-router-dom";


const LeftMenu = () => {
    const [nav, setNav] = useState(false);
    const location = useLocation();
    const handleClick = () => {
        setNav(!nav);
    };

    // Função para verificar se rota está ativa
    const isActive = (path) => location.pathname === path

    return (
        <div className={nav ? "LeftMenu-Component" : "LeftMenu-Component-clicked"}>
            <i
                className={
                    nav
                        ? "btn-effect fa-solid fa-circle-chevron-left"
                        : "btn-effect fa-solid fa-circle-chevron-right"
                }
                onClick={handleClick}
                id="menu--icon"
            ></i>

            <div className="leftmenu-itens">
                <Link id="Link" to="/jogo-seguro-ai/admin-home-page">
                    <div className="leftmenu--iten">
                        <i className="fa-solid fa-house"></i>
                        {isActive("/jogo-seguro-ai/admin-home-page") && (
                            <span className="active-indicator" />
                        )}
                        <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Início</h1>
                    </div>
                </Link>

                <Link id="Link" to="/jogo-seguro-ai/admin-key-management-page">
                    <div className="leftmenu--iten">
                        <i className="fa-solid fa-key"></i>
                        {isActive("/jogo-seguro-ai/admin-key-management-page") && (
                            <span className="active-indicator" />
                        )}
                        <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Gestão de Chaves</h1>
                    </div>
                </Link>

                <Link id="Link" to="/jogo-seguro-ai/admin-user-management-page">
                    <div className="leftmenu--iten">
                        <i className="fa-solid fa-gear"></i>
                        {isActive("/jogo-seguro-ai/admin-user-management-page") && (
                            <span className="active-indicator" />
                        )}
                        <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Gestão de Usuários</h1>
                    </div>
                </Link>

                <Link id="Link" to="/jogo-seguro-ai/admin-activities-page">
                    <div className="leftmenu--iten">
                        <i className="fa-solid fa-rectangle-list"></i>
                        {isActive("/jogo-seguro-ai/admin-activities-page") && (
                            <span className="active-indicator" />
                        )}
                        <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Atividades</h1>
                    </div>
                </Link>

                <Link id="Link" to="/" onClick={() => { localStorage.removeItem("token"); localStorage.removeItem("userId"); localStorage.removeItem("username"); localStorage.removeItem("role"); }}>
                    <div className="leftmenu--iten" id="out--icon">
                        <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Sair</h1>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default LeftMenu;
