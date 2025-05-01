import React from "react";
import "./Admin.scss";
import styled from 'styled-components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Key, User, Bell, BarChart } from 'lucide-react';

import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

const Container = styled.div`
  padding: 32px;
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 500;
  color: #333;
  margin-bottom: 20px;
  font-family: "Roboto";
  font-weight: 400;
  span {
    color: #f39300;
    font-weight: bold;
    font-family: "Roboto";
  }
`;

const Content = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
`;

const CardBox = styled.div`
  background: #f7f7f7;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
`;

const Info = styled.div`
  font-size: 15px;
  font-family: "Roboto";
  font-weight: 300;
  span {
    display: block;
    font-weight: 300;
    font-size: 16px;
  }
`;

const ChartBox = styled.div`
  flex: 1;
  min-width: 400px;
`;

const data = [
    { dia: '01', chaves: 10, usuarios: 30, alertas: 1 },
    { dia: '02', chaves: 40, usuarios: 55, alertas: 2 },
    { dia: '03', chaves: 60, usuarios: 100, alertas: 4 },
    { dia: '04', chaves: 75, usuarios: 90, alertas: 6 },
    { dia: '05', chaves: 80, usuarios: 50, alertas: 3 },
    { dia: '06', chaves: 90, usuarios: 20, alertas: 5 },
    { dia: '07', chaves: 100, usuarios: 95, alertas: 6 },
];

const HomeAdminPage = () => {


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
                            <Info>Chaves ativas: <span>12</span></Info>
                        </Card>
                        <Card>
                            <User color="#f39300" />
                            <Info>Usuários: <span>50</span></Info>
                        </Card>
                        <Card>
                            <Bell color="#f39300" />
                            <Info>Alertas: <span>3</span></Info>
                        </Card>
                        <Card>
                            <BarChart color="#f39300" />
                            <Info>Requisições: <span>1200</span></Info>
                        </Card>
                    </CardBox>

                    <h2 style={{ color: "#f39300", margin: "40px 0 20px", fontFamily: "Roboto", fontWeight: "400"  }}>Atividades Recentes</h2>
                    <ChartBox>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={data}>
                                <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
                                <XAxis dataKey="dia" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="chaves" name="Novas chaves criadas" stroke="#007bff" />
                                <Line type="monotone" dataKey="usuarios" name="Novos usuários cadastrados" stroke="#e74c3c" />
                                <Line type="monotone" dataKey="alertas" name="Alertas gerados" stroke="#f39300" />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartBox>
                </Container>
            </div>
        </>


    )
}

export default HomeAdminPage;
