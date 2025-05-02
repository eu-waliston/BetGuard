import "./User.scss";
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Clipboard } from 'lucide-react';
import axios from 'axios';
import UserLeftMenu from "../../components/MenuBars/LeftMenuUser";

const PageWrapper = styled.div`
  padding: 32px;
  font-family: 'Roboto', sans-serif;
`;

const Title = styled.h2`
  font-weight: 500;
  font-size: 22px;
  color: #f39300;
  margin-bottom: 16px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  margin-bottom: 12px;
  span {
    font-weight: 600;
    color: ${props => (props.active ? 'green' : 'red')};
  }
`;

const KeyContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ApiKeyInput = styled.input`
  background: #e0e0e0;
  border: none;
  border-radius: 6px;
  padding: 10px;
  font-size: 16px;
  width: 350px;
  color: #333;
  font-family: monospace;
`;

const CopyButton = styled.button`
  background: none;
  border: none;
  color: #f39300;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    transform: scale(1.05);
  }
`;

const RequestButton = styled.button`
  background: #f39300;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 12px;

  &:hover {
    background: #e67e00;
  }
`;

const KeysUserPage = () => {
  const [apiKey, setApiKey] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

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
        const response = await axios.get(`http://localhost:1330/api/keygen/${userId}`);
        setApiKey(response.data.key || null);
      } catch (error) {
        console.error('Erro ao buscar chave:', error);
        setApiKey(null);
      } finally {
        setLoading(false);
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
      await axios.post('http://localhost:1330/api/request-key', { userId });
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
