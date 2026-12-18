import React, { useEffect, useState } from "react";
import "../../utilities/variables.scss";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import axios from "axios";
import { API_URL } from "../../config/api";
import { DashboardContainer, ChartBox, TitleDash } from "./DasboardStyledComponents";
const COLORS = ["#2ecc71", "#f1c40f", "#e74c3c"];

export default function UserDashboard() {
  const [chartData, setChartData] = useState([]);
  const [userId, setUserId] = useState(null);
  const [formattedData, setFormattedData] = useState([]);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) setUserId(storedUserId);
  }, []);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    async function loadDashboard() {
      try {
        const [alertsResponse, depositsResponse, betsResponse] = await Promise.all([
          axios.get(API_URL + "/api/alerts/" + userId),
          axios.get(API_URL + "/api/deposits/" + userId),
          axios.get(API_URL + "/api/bets/" + userId).catch((error) => {
            if (error.response?.status === 404) return { data: { bets: [] } };
            throw error;
          }),
        ]);
        if (!active) return;
        const alerts = alertsResponse.data || [];
        const grouped = alerts.reduce((acc, item) => {
          const type = item.type?.toLowerCase();
          if (type) acc[type] = (acc[type] || 0) + 1;
          return acc;
        }, {});
        setFormattedData(Object.entries(grouped).map(([name, value]) => ({ name, value })));

        const byDay = new Map();
        const addActivity = (items, key) => items.forEach((item) => {
          const date = new Date(item.timestamp);
          const day = date.toISOString().slice(0, 10);
          const row = byDay.get(day) || { date: date.toLocaleDateString("pt-BR"), deposits: 0, bets: 0, sortKey: day };
          row[key] += Number(item.value) || 0;
          byDay.set(day, row);
        });
        addActivity(depositsResponse.data || [], "deposits");
        addActivity(betsResponse.data?.bets || [], "bets");
        setChartData(Array.from(byDay.values()).sort((a, b) => a.sortKey.localeCompare(b.sortKey)));
      } catch (error) {
        console.error("Erro ao carregar o dashboard:", error);
      }
    }
    loadDashboard();
    return () => { active = false; };
  }, [userId]);

  return (
    <DashboardContainer>
      <ChartBox>
        <TitleDash className="item--graph">Depósitos vs Apostas</TitleDash>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="deposits" stroke="#f39300" name="Depósitos" />
            <Line type="monotone" dataKey="bets" stroke="#8884d8" name="Apostas" />
          </LineChart>
        </ResponsiveContainer>
      </ChartBox>
      <ChartBox>
        <TitleDash>Níveis de Risco / Alertas</TitleDash>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={formattedData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
              {formattedData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartBox>
    </DashboardContainer>
  );
}
