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
    color: green;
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

const KeysUserPage = () => {
    const [apiKey, setApiKey] = useState('');

    useEffect(() => {
        async function fetchKey() {
            try {
                const userId = await axios.get(``)
                const response = await axios.get(`http://localhost:1330/api/keygen/${userId}`, {
                    headers: {
                        'Authorization': 'Bearer TOKEN_DO_USUARIO', // ou x-api-key
                    }
                });
                setApiKey(response.data.key);
            } catch (error) {
                console.error('Erro ao buscar chave:', error);
            }
        }

        fetchKey();
    }, [])

    const handleCopy = () => {
        navigator.clipboard.writeText(apiKey);
        alert("Chave copiada!");
    };
    return (
        <>
            <UserLeftMenu />
            <div className={"keys__user__component"} id="keys__user">
                <PageWrapper>
                    <Title>Minhas Chaves</Title>
                    <Subtitle>Sua assinatura encontra-se: <span>ATIVA</span></Subtitle>
                    <KeyContainer>
                        <ApiKeyInput value={apiKey} readOnly />
                        <CopyButton onClick={handleCopy}>
                            <Clipboard size={20} />
                        </CopyButton>
                    </KeyContainer>
                </PageWrapper>
            </div>
        </>
    )
}

export default KeysUserPage;
