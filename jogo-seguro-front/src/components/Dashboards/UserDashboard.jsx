import React, { useEffect, useState } from "react";
import "../../utilities/variables.scss"
import styled from "styled-components";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import axios from "axios";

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
  const [risks, setRisks] = useState([]);
  const [formattedData, setFormattedData] = useState([]);



  useEffect(() => {
    async function fetchKey() {
      try {
        const response = await axios.get(`${API_ROUTE}/api/get-all-deposits`);

        setChartData(response.data);


      } catch (error) {
        console.error('Erro ao buscar chave:', error);
      }
    }

    fetchKey();
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('userId'));
    if (user) {
      setUserId(user);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      async function fetchKey() {
        try {
          const response = await axios.get(`${API_ROUTE}/api/alerts/${userId}`);
          setRisks(response.data);


          // Agrupamento por tipo de risco
          const grouped = risks.reduce((acc, item) => {
            const type = item.type?.toLowerCase();
            if (!type) return acc;

            if (acc[type]) {
              acc[type].value += 1;
            } else {
              acc[type] = {
                name: type,
                value: 1,
              };
            }
            return acc;
          }, {});

          const formatted = Object.values(grouped);
          setFormattedData(formatted);

        } catch (error) {
          console.error('Erro ao buscar Apostas:', error);
          setRisks([]);
        }
      }
      fetchKey();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);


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
              data={formattedData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {formattedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartBox>
    </DashboardContainer>
  );
}
