import React, { useEffect, useState } from "react";
import "../../utilities/variables.scss"
import styled from "styled-components";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
   PieChart, Pie, Cell
} from "recharts";
import axios from "axios";


// Dados fictícios
const depositApostaData = [
  { index: 1, deposito: 150, aposta: 90 },
  { index: 2, deposito: 300, aposta: 250 },
  { index: 3, deposito: 100, aposta: 120 },
  { index: 4, deposito: 450, aposta: 300 },
  { index: 5, deposito: 200, aposta: 180 },
  { index: 6, deposito: 350, aposta: 400 },
  { index: 7, deposito: 250, aposta: 230 },
];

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

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function fetchKey() {
      try {
        const response = await axios.get(`http://localhost:1330/api/get-all-deposits`);

        setChartData(response.data);
        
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
          <LineChart data={depositApostaData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="index" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="deposito" stroke="#f39300" name="Depósitos" />
            <Line type="monotone" dataKey="aposta" stroke="#8884d8" name="Apostas" />
          </LineChart>
        </ResponsiveContainer>
      </ChartBox>

      <ChartBox>
        <Title>Níveis de Risco / Alertas</Title>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={alertRiskData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {alertRiskData.map((entry, index) => (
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
