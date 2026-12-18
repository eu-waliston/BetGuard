import React, { useState, useEffect } from "react";
import "./Admin.scss";
import { Key, User, Bell, BarChart } from 'lucide-react';

import axios from "axios";
import { API_URL } from "../../config/api";

import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

import {
  Container,
  Title,
  Content,
  CardBox,
  Card,
  Info,
  ChartBox
} from "./adminStyledComponents"



const HomeAdminPage = () => {

  const [userId, setUserId] = useState(null);


  const [dashboardInfo, setDashboardInfo] = useState({
    totalChaves: 0,
    totalUsuarios: 0,
    totalAlertas: 0,
    totalRequisicoes: 0,
  });

  // user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('userId'));
    if (user) {
      setUserId(user);
    }
  }, []);

  //grafico de barra
  useEffect(() => {
    if (!userId) return;

    async function fetchDashboardInfo() {
      try {
        const [chaves, usuarios, alertas, requisicoes] = await Promise.all([
          axios.get(`${API_URL}/api/keygen/${userId}`),
          axios.get(`${API_URL}/api/users`),
          axios.get(`${API_URL}/api/alerts/${userId}`),
          axios.get(`${API_URL}/api/requests/${userId}`),
        ]);


        let totalChaves = 0;
        const keyData = chaves.data.key;
        if (Array.isArray(keyData)) {
          totalChaves = keyData.length;
        } else if (typeof keyData === 'string') {
          totalChaves = keyData.split(/[\s,]+/).filter(Boolean).length;
        }

        setDashboardInfo({
          totalChaves,
          totalUsuarios: usuarios.data.length || 0,
          totalAlertas: alertas.data.length || 0,
          totalRequisicoes: requisicoes.data.count || 0,
        });
      } catch (err) {
        console.error('Erro ao carregar dados do dashboard:', err);
      }
    }

    fetchDashboardInfo();
  }, [userId]);




  return (
    <>
      <AdminLeftMenu />
      <div className={"home__admin__component"} id="home__user">
        <Container>
          <Title>Bem-vindo ao painel administrativo do <span>Jogo Seguro IA</span></Title>

          <h2 style={{ color: "#f39300", margin: "20px 0", fontFamily: "Roboto", fontWeight: "400" }}>Visão Geral</h2>
          <CardBox>
            <Card>
              <Key color="#f39300" />
              <Info>Chaves ativas: <span>{dashboardInfo.totalChaves}</span></Info>
            </Card>
            <Card>
              <User color="#f39300" />
              <Info>Usuários: <span>{dashboardInfo.totalUsuarios}</span></Info>
            </Card>
            <Card>
              <Bell color="#f39300" />
              <Info>Alertas: <span>{dashboardInfo.totalAlertas}</span></Info>
            </Card>
            <Card>
              <BarChart color="#f39300" />
              <Info>Requisições: <span>{dashboardInfo.totalRequisicoes}</span></Info>
            </Card>
          </CardBox>

          <h2 style={{ color: "#f39300", margin: "40px 0 20px", fontFamily: "Roboto", fontWeight: "400" }}>Atividades Recentes</h2>
          <ChartBox>
            <p>O histórico diário ainda não é armazenado pela API. Os indicadores acima mostram os totais atuais, sem simular uma série histórica.</p>
          </ChartBox>
        </Container>
      </div>
    </>


  )
}

export default HomeAdminPage;
