import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import axios from "axios";
import "./Dash.scss"

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

import {
  ActivityWrapper,
  Title,
  ActivityItem,
  IconWrapper,
  ActivityContent,
  ActivityType,
  ActivityTime,
  ActivityDescription,
  ChartSection
} from "./DasboardStyledComponents"


const COLORS = ['#2ecc71', '#f1c40f', '#e74c3c'];

export default function ActivityList() {

  const API_ROUTE = "http://localhost:1330"

  // eslint-disable-next-line no-unused-vars
  const [chartData, setChartData] = useState([]);
  const [userId, setUserId] = useState(null);
  const [risks, setRisks] = useState([]);
  const [formattedData, setFormattedData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [activityData, setActivityData] = useState([]);
  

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

  useEffect(() => {
    if (!userId) return;

    async function fetchSummary() {
      
      try {
        const [depositos, apostas, alerts, requisicoes, chaves] = await Promise.all([
          axios.get(`${API_ROUTE}/api/get-all-deposits/`),
          axios.get(`${API_ROUTE}/api/bets/${userId}`),
          axios.get(`${API_ROUTE}/api/alerts/${userId}`),
          axios.get(`${API_ROUTE}/api/requests/${userId}`),
          axios.get(`${API_ROUTE}/api/keygen/${userId}`),
        ]);

        let totalChaves = 0;
        const keyData = chaves.data.key;
  
        if (Array.isArray(keyData)) {
          totalChaves = keyData.length;
        } else if (typeof keyData === 'string') {
          totalChaves = keyData.split(/[\s,]+/).filter(Boolean).length;
        }
  

        const data = [
          { tipo: 'Depósitos', total: depositos.data.length },
          { tipo: 'Apostas', total: apostas.data.bets.length },
          { tipo: 'Alertas', total: alerts.data.length },
          { tipo: 'Requisições', total: requisicoes.data.count },
          { tipo: 'Chaves', total: totalChaves },
        ];
        
      
        setBarData(data);
      } catch (err) {
        console.error('Erro ao buscar dados do resumo:', err);
        setBarData([]);
      }
    }

    fetchSummary();
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    async function fetchSummary() {
      try {
        const [depositos, apostas, alerts, requisicoes, chaves] = await Promise.all([
          axios.get(`${API_ROUTE}/api/get-all-deposits/`),
          axios.get(`${API_ROUTE}/api/bets/${userId}`),
          axios.get(`${API_ROUTE}/api/alerts/${userId}`),
          axios.get(`${API_ROUTE}/api/requests/${userId}`),
          axios.get(`${API_ROUTE}/api/keygen/${userId}`),
        ]);

        // Processa o número de chaves
        let totalChaves = 0;
        const keyData = chaves.data.key;
        if (Array.isArray(keyData)) {
          totalChaves = keyData.length;
        } else if (typeof keyData === 'string') {
          totalChaves = keyData.split(/[\s,]+/).filter(Boolean).length;
        }

        // Formata os dados para o gráfico
        const formattedData = [
          {
            type: 'Depósitos',
            description: `${depositos.data.length} depósitos realizados`,
            time: new Date().toLocaleString(),
            color: '#3498db',
          },
          {
            type: 'Apostas',
            description: `${apostas.data.bets.length} apostas feitas`,
            time: new Date().toLocaleString(),
            color: '#9b59b6',
          },
          {
            type: 'Alertas',
            description: `${alerts.data.length} alertas gerados`,
            time: new Date().toLocaleString(),
            color: '#e74c3c',
          },
          {
            type: 'Requisições',
            description: `${requisicoes.data.count} requisições feitas`,
            time: new Date().toLocaleString(),
            color: '#2ecc71',
          },
          {
            type: 'Chaves',
            description: `${totalChaves} chaves geradas`,
            time: new Date().toLocaleString(),
            color: '#f39300',
          },
        ];

        setActivityData(formattedData);
      } catch (err) {
        console.error('Erro ao buscar dados do resumo:', err);
        setActivityData([]);
      }
    }

    fetchSummary();
  }, [userId]);

  return (
    <ActivityWrapper>
      <Title id='title'>Atividades Recentes</Title>
      {activityData.map((item, idx) => (
        <ActivityItem key={idx} color={item.color}>
          <IconWrapper color={item.color}>
            <Clock size={20} />
          </IconWrapper>
          <ActivityContent>
            <ActivityType>{item.type}</ActivityType>
            <ActivityDescription>{item.description}</ActivityDescription>
            <ActivityTime>{item.time}</ActivityTime>
          </ActivityContent>
        </ActivityItem>
      ))}

      <ChartSection>
        <Title>Resumo das Ações</Title>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="tipo" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#f39300" />
          </BarChart>
        </ResponsiveContainer>
      </ChartSection>

      <ChartSection>
        <Title>Níveis de Risco Detectados</Title>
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
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartSection>
    </ActivityWrapper>
  );
}


