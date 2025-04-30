import React, {useState} from "react";
import "./LeftMenuUser.scss";

const LeftMenu = () => {
    const [nav, setNav] = useState(false);
    const handleClick = () => {
        setNav(!nav);
    };

    return (
        <div className={nav ? "LeftMenu-Component" : "LeftMenu-Component-clicked"} >
            <i class={nav ? "btn-effect fa-solid fa-circle-chevron-left" : "btn-effect fa-solid fa-circle-chevron-right"}
               onClick={handleClick} id={"menu--icon"}></i>

            <div className="leftmenu-itens">

                <div className="leftmenu--iten">
                    <i className="fa-solid fa-house"></i>
                    <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>
                        Inicio
                    </h1>
                </div>

                <div className="leftmenu--iten">
                    <i className="fa-solid fa-key"></i>
                    <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Minas Chaves</h1>
                </div>

                <div className="leftmenu--iten">
                    <i className="fa-solid fa-rectangle-list"></i>
                    <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>Minhas Atividades</h1>
                </div>

                <div className="leftmenu--iten" id={"out--icon"}>
                    <i className="fa-solid fa-solid fa-arrow-right-from-bracket"></i>
                    <h1 className={nav ? "leftmenu--iten-h1" : "h1-effect"}>
                        Sair
                    </h1>
                </div>

            </div>
        </div>
    );
};

export default LeftMenu;
