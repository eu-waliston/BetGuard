import React from "react";
import "./User.scss";

import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";

const ActivitiesUserPage = () => {

    return (
        <>
            <UserLeftMenu />
            <div className={"activities__user__component"} id="activities__user">
                <h1>Minhas Atividades</h1>
                <div className="informations-square">

                </div>
            </div>
        </>
    )
}

export default ActivitiesUserPage;
