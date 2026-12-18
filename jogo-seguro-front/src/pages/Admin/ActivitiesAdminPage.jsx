import React, {useEffect, useState} from "react";
import "./Admin.scss";
import RequestStatsCard from "./RequestStatsCard";

import axios from 'axios';
import { API_URL } from "../../config/api";
import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

import {
    PageWrapper,
    Title,
    ChartContainer,
    Section,
    SubTitle,
    GenerateButton
} from "./ActivitiesStyledComponets.js"

const HomeAdminPage = () => {


    const [userId, setUserId] = useState(null);

    const [dashboardInfo, setDashboardInfo] = useState({
        totalChaves: 0,
        totalUsuarios: 0,
        totalAlertas: 0,
    });

    const handleGenerateReport = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/reports/pdf/${userId}`, { responseType: 'blob' });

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
                    axios.get(`${API_URL}/api/keygen/${userId}`),
                    axios.get(`${API_URL}/api/users`),
                    axios.get(`${API_URL}/api/alerts/${userId}`),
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
                            <div className="activity-summary">
                                <p>Chaves cadastradas: <strong>{dashboardInfo.totalChaves}</strong></p>
                                <p>Usuários cadastrados: <strong>{dashboardInfo.totalUsuarios}</strong></p>
                                <p>Alertas registrados: <strong>{dashboardInfo.totalAlertas}</strong></p>
                                <small>O histórico diário ainda não é armazenado pela API. Estes são os totais atuais.</small>
                            </div>
                        </ChartContainer>

                        <ChartContainer>
                            <SubTitle>Distribuição de Requisições</SubTitle>
                            <RequestStatsCard />
                        </ChartContainer>
                    </Section>
                    <GenerateButton  onClick={handleGenerateReport}>Gerar Relatório</GenerateButton>
                </PageWrapper>
            </div>
        </>

    )
}

export default HomeAdminPage;
