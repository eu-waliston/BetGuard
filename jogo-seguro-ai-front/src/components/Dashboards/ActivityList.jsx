import React from 'react';
import styled from 'styled-components';
import { Clock } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import "./Dash.scss"
import axios from "axios";

const ActivityWrapper = styled.div`
  padding: 24px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 22px;
  color: #2c3e50;
  margin-bottom: 20px;
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-left: 4px solid ${props => props.color || "#f39300"};
  border-radius: 8px;
  background: #f9f9f9;
  margin-bottom: 12px;
`;

const IconWrapper = styled.div`
  color: ${props => props.color || "#f39300"};
  margin-top: 4px;
`;

const ActivityContent = styled.div`
  flex: 1;
`;

const ActivityType = styled.span`
  font-weight: 600;
  color: #34495e;
`;

const ActivityTime = styled.time`
  font-size: 14px;
  color: #999;
`;

const ActivityDescription = styled.p`
  margin: 4px 0 0;
  font-size: 15px;
  color: #666;
`;

const ChartSection = styled.div`
  margin-top: 40px;
`;

const activityData = [
  {
    type: 'Requisição API',
    description: 'Usuário acessou /api/depositos',
    time: '2025-04-29 10:22',
    color: '#3498db',
  },
  {
    type: 'Criação de Chave',
    description: 'Nova chave gerada com papel "cliente"',
    time: '2025-04-29 09:58',
    color: '#f39300',
  },
  {
    type: 'Depósito',
    description: 'Usuário depositou R$200,00',
    time: '2025-04-29 08:45',
    color: '#2ecc71',
  },
  {
    type: 'Aposta',
    description: 'Aposta registrada no valor de R$150,00',
    time: '2025-04-29 08:30',
    color: '#9b59b6',
  },
  {
    type: 'Alerta',
    description: 'Risco de ludopatia elevado detectado',
    time: '2025-04-29 07:50',
    color: '#e74c3c',
  },
];

// Dados fictícios
const barData = [
  { tipo: 'Depósitos', total: 5 },
  { tipo: 'Apostas', total: 3 },
  { tipo: 'Alertas', total: 2 },
  { tipo: 'Requisições', total: 6 },
  { tipo: 'Chaves', total: 1 },
];

const pieData = [
  { name: 'Risco Baixo', value: 5 },
  { name: 'Risco Moderado', value: 3 },
  { name: 'Risco Alto', value: 2 },
];

const COLORS = ['#2ecc71', '#f1c40f', '#e74c3c'];

export default function ActivityList() {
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
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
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
