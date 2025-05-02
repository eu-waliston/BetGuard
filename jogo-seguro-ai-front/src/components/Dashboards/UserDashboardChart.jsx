// src/components/UserDashboardChart.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import styled from "styled-components";
import fakeData from './userChartData.json';

const ChartWrapper = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  padding: 2rem;
  width: 100%;
`;


export default function UserDashboardChart() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function fetchKey() {
      try {
        const response = await axios.get(`http://localhost:1330/api/get-all-deposits`);
        setChartData(response || null);
        console.log(chartData.data);
        
      } catch (error) {
        console.error('Erro ao buscar chave:', error);
      }
    }

    fetchKey();
  }, []);


  return (
    <ChartWrapper>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis dataKey="index" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="deposito" stroke="#f39300" name="Depósitos" />
          <Line type="monotone" dataKey="aposta" stroke="#0a0a23" name="Apostas" />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
