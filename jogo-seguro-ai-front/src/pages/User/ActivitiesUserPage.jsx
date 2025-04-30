import React from "react";
import "./User.scss";

import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";
import ActivityList from "../../components/Dashboards/ActivityList"

const ActivitiesUserPage = () => {

    return (
        <>
            <UserLeftMenu />
            <div className={"activities__user__component"} id="activities__user">
                
                <div className="informations-square">
                   <ActivityList /> 
                </div>
            </div>
        </>
    )
}

export default ActivitiesUserPage;
