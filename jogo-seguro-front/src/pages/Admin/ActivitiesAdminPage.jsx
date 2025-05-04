import React, {useEffect, useState} from "react";
import "./Admin.scss";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

import axios from 'axios';
import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

import {
    PageWrapper,
    Title,
    ChartContainer,
    Section,
    SubTitle,
    GenerateButton
} from "./ActivitiesStyledComponets.js"

const COLORS = ["#3366cc", "#e74c3c", "#f1c40f", "#27ae60", "#8e44ad"];

const pieData = [
    { name: 'POST', value: 9 },
    { name: 'GET', value: 10 },
    { name: 'UPDATE', value: 1 },
    { name: 'DELETE', value: 1 },
    { name: 'Requisições', value: 73 },
];

const HomeAdminPage = () => {

    const API_ROUTE = "http://localhost:1330"

    const [userId, setUserId] = useState(null);

    const [dashboardInfo, setDashboardInfo] = useState({
        totalChaves: 0,
        totalUsuarios: 0,
        totalAlertas: 0,
    });

    const lineData = [
        { date: '01', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '02', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '03', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '04', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '05', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '06', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
        { date: '07', keys: dashboardInfo.totalChaves, users: dashboardInfo.totalUsuarios, alerts: dashboardInfo.totalAlertas },
    ];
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

    //user id
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userId'));
        if (user) {
            setUserId(user);
        }
    }, []);

    useEffect(() => {
        if (!userId) return;

        async function fetchDashboardInfo() {
            try {
                const [chaves, usuarios, alertas] = await Promise.all([
                    axios.get(`${API_ROUTE}/api/keygen/${userId}`),
                    axios.get(`${API_ROUTE}/api/users`),
                    axios.get(`${API_ROUTE}/api/alerts/${userId}`),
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
