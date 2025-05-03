import React, { useEffect, useState } from "react";
import "../../utilities/variables.scss"
import styled from "styled-components";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
   PieChart, Pie, Cell
} from "recharts";
import axios from "axios";

const alertRiskData = [
  { name: "Baixo", value: 3 },
  { name: "Moderado", value: 2 },
  { name: "Alto", value: 1 },
];

const COLORS = ["#2ecc71", "#f1c40f", "#e74c3c"];

const DashboardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px;
`;

const ChartBox = styled.div`
  flex: 1;
  min-width: 300px;
  max-width: 600px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

const Title = styled.h3`
  color: #f39300;
  margin-bottom: 12px;
  font-family: "Roboto";
  font-weight: 300;
`;

export default function UserDashboard() {

  const API_ROUTE = "http://localhost:1330"

  const [chartData, setChartData] = useState([]);
  const [userId, setUserId] = useState(null);
  const [risk, setRisks] = useState([]);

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
        const response = await axios.get(`${API_ROUTE}/api/bets/${userId}`);
        setRisks(response.data);
        console.log(response.data);
        
      } catch (error) {
        console.error('Erro ao buscar Apostas:', error);
        setRisks(null);
      } 
    }

    fetchKey();
  }, [userId]);

  useEffect(() => {
    async function fetchKey() {
      try {
        const response = await axios.get(`${API_ROUTE}/api/get-all-deposits`);

        setChartData(response.data);
        console.log(chartData);
        
        
      } catch (error) {
        console.error('Erro ao buscar chave:', error);
      }
    }

    fetchKey();
  }, []);


  return (
    <DashboardContainer>
      <ChartBox>
        <Title className="item--graph">Depósitos vs Apostas</Title>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="index" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#f39300" name="Depósitos" />
            <Line type="monotone" dataKey="aposta" stroke="#8884d8" name="Apostas" />
          </LineChart>
        </ResponsiveContainer>
      </ChartBox>

      <ChartBox>
        <Title>Níveis de Risco / Alertas</Title>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={risk}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {risk.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartBox>
    </DashboardContainer>
  );
}
