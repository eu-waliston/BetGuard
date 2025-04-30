import React from "react";
import "./User.scss";

import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";

const KeysUserPage = () => {
    const status = "ATIVA"
    const keyNumber = "sfjsdlkfsjlksjlskjslksjlskfjslkksjfls"

    // aqui ele vai pegar os status no banco de tiver conta retora chave se n retorna mensagem )
    // com botão de assinatura que manda msg pro adm ou pag de planos)

    // obs fazer o botão de copiar pegara chave no banco de dados tambem
    return (
        <>
            <UserLeftMenu />
            <div className={"keys__user__component"} id="keys__user">
                <h1 className="keys-style">Minhas Chaves</h1>
                <h1 className="status-account-style">Sua asinatura encontra-se: <span className="activities-status">{status}</span></h1>
                <div>
                    <h1 className="clip-key-number">Chave: <span>{keyNumber}</span> <i class="fa-solid fa-copy"></i></h1>
                    
                </div>
            </div>
        </>
    )
}

export default KeysUserPage;
