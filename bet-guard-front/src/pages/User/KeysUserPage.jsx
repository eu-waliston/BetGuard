import "./User.scss";
import React, { useEffect, useState } from 'react';
import { Clipboard } from 'lucide-react';
import axios from "axios";
import { API_URL } from "../../config/api";
import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";
import {
  PageWrapper,
  Title,
  Subtitle,
  KeyContainer,
  ApiKeyInput,
  CopyButton,
  RequestButton
} from "./UserStyledComponents"


const KeysUserPage = () => {
  const [apiKey, setApiKey] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('userId'));
    if (user) {
      setUserId(user);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;
    async function fetchKey() {
      try {
        const response = await axios.get(`${API_URL}/api/keygen/${userId}`);
        setApiKey(response.data.key || null);
      } catch (error) {
        console.error('Erro ao buscar chave:', error);
        setApiKey(null);
      }
    }

    fetchKey();
  }, [userId]);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    alert("Chave copiada!");
  };

  const handleRequestKey = async () => {
    try {
      await axios.post(`${API_URL}/api/request-key`, { userId });
      alert("Solicitação enviada ao administrador. Aguarde retorno.");
    } catch (error) {
      console.error("Erro ao solicitar chave:", error);
      alert("Erro ao enviar solicitação. Tente novamente mais tarde.");
    }
  };

  return (
    <>
      <UserLeftMenu />
      <div className="keys__user__component" id="keys__user">
        <PageWrapper>
          <Title>Minhas Chaves</Title>

          <Subtitle active={!!apiKey}>
            Sua assinatura encontra-se: <span>{apiKey ? "ATIVA" : "INATIVA"}</span>
          </Subtitle>

          {apiKey ? (
            <KeyContainer>
              <ApiKeyInput value={apiKey} readOnly />
              <CopyButton onClick={handleCopy}>
                <Clipboard size={20} />
              </CopyButton>
            </KeyContainer>
          ) : (
            <>
              <p style={{ color: "#999", marginTop: "8px" }}>
                Nenhuma chave ativa encontrada. Clique abaixo para solicitar uma nova:
              </p>
              <RequestButton onClick={handleRequestKey}>
                Solicitar nova chave
              </RequestButton>
            </>
          )}
        </PageWrapper>
      </div>
    </>
  );
};

export default KeysUserPage;
