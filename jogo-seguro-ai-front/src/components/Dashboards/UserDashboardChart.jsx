// src/components/UserDashboardChart.jsx
import React, { useEffect, useState } from "react";
//import axios from "axios";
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


export default function UserDashboardChart({ userId }) {
  const [chartData, setChartData] = useState([]);
  

  /**
   *   useEffect(() => {
    async function fetchData() {
      const { data } = await axios.get(`/api/user-dashboard/${userId}`);
      const merged = [];

      const deposits = data.deposits;
      const bets = data.bets;

      const length = Math.max(deposits.length, bets.length);
      for (let i = 0; i < length; i++) {
        merged.push({
          index: i + 1,
          deposito: deposits[i]?.value || 0,
          aposta: bets[i]?.value || 0,
        });
      }

      setChartData(merged);
    }

    fetchData();
  }, [userId]);
   */
  useEffect(() => {
    setChartData(fakeData);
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
          <Line type="monotone" dataKey="aposta" stroke="#0e0eca" name="Apostas" />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}
