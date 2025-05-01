import React from "react";
import "./Admin.scss";

import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";


const UserManagementAdminPage = () => {


    return (
        <>
            <AdminLeftMenu />
            <div className={"user_management__admin__component"} id="home__user">

            </div>
        </>
    )
}

export default UserManagementAdminPage;
