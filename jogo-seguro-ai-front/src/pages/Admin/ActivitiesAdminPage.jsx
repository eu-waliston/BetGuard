import React from "react";
import "./Admin.scss";
import styled from 'styled-components';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

import axios from 'axios';
import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

const PageWrapper = styled.div`
  padding: 32px;
  font-family: 'Roboto', sans-serif;
`;

const Title = styled.h2`
  font-weight: 400;
  font-size: 24px;
  margin-bottom: 24px;
  font-weight: 300;
  span {
    color: #f39300;
    font-weight: 500;
  }
`;

const Section = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  margin-bottom: 40px;
`;

const ChartContainer = styled.div`
  flex: 1;
  min-width: 300px;
  max-width: 600px;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
`;

const SubTitle = styled.h3`
  color: #f39300;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 12px;
`;

const GenerateButton = styled.button`
  background-color: #f39300;
  color: white;
  padding: 14px 28px;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

const COLORS = ["#3366cc", "#e74c3c", "#f1c40f", "#27ae60", "#8e44ad"];

// Dados fictícios
const lineData = [
    { date: '01', keys: 15, users: 30, alerts: 1 },
    { date: '02', keys: 50, users: 55, alerts: 2 },
    { date: '03', keys: 60, users: 100, alerts: 3 },
    { date: '04', keys: 70, users: 90, alerts: 2 },
    { date: '05', keys: 80, users: 50, alerts: 1 },
    { date: '06', keys: 90, users: 20, alerts: 0 },
    { date: '07', keys: 100, users: 100, alerts: 4 },
];

const pieData = [
    { name: 'POST', value: 9 },
    { name: 'GET', value: 10 },
    { name: 'UPDATE', value: 1 },
    { name: 'DELETE', value: 1 },
    { name: 'Requisições', value: 73 },
];

const HomeAdminPage = () => {
    const userId = 'admin';

    const handleGenerateReport = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/api/reports/${userId}`, {
                headers: {
                    'x-api-key': 'SUA_API_KEY_AQUI' // se for necessário
                },
                responseType: 'blob' // caso seja PDF
            });

            // cria o link p/ download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `relatorio_${userId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Erro ao gerar relatório:", error);
            alert("Erro ao gerar relatório.");
        }
    };

    return (
        <>
            <AdminLeftMenu />
            <div className={"activities__admin__component"} id="home__user">
                <PageWrapper>
                    <Title>Bem-Vindo ao Painel de <span>Atividades</span></Title>

                    <Section>
                        <ChartContainer>
                            <SubTitle>Atividades da API</SubTitle>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={lineData}>
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="keys" name="Novas chaves criadas" stroke="#3366cc" strokeWidth={2} />
                                    <Line type="monotone" dataKey="users" name="Novos usuários cadastrados" stroke="#e74c3c" strokeWidth={2} />
                                    <Line type="monotone" dataKey="alerts" name="Alertas gerados" stroke="#f39300" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </ChartContainer>

                        <ChartContainer>
                            <SubTitle>Distribuição de Requisições</SubTitle>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                        ))}
                                    </Pie>
                                    <Legend verticalAlign="middle" align="right" />
                                </PieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </Section>

                    <GenerateButton  onClick={handleGenerateReport}>Gerar Relatório</GenerateButton>
                </PageWrapper>
            </div>
        </>

    )
}

export default HomeAdminPage;
