import styled from 'styled-components';

//HOME USER PAGE STYLED COMPONENTS

export const DashboardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px;
`;

export const ChartBox = styled.div`
  flex: 1;
  min-width: 300px;
  max-width: 600px;
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

export const TitleDash = styled.h3`
  color: #f39300;
  margin-bottom: 12px;
  font-family: "Roboto";
  font-weight: 300;
`;

//ACTIVITIES LIST STYLED COMPONENTS

export const ActivityWrapper = styled.div`
  padding: 24px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  max-width: 800px;
  margin: 0 auto;
`;

export const Title = styled.h2`
  font-size: 22px;
  color: #f39300;
  margin-bottom: 20px;
  font-family: "Roboto";
  font-weight: 300;
`;

export const ActivityItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-left: 4px solid ${props => props.color || "#f39300"};
  border-radius: 8px;
  background: #f9f9f9;
  margin-bottom: 12px;
`;

export const IconWrapper = styled.div`
  color: ${props => props.color || "#f39300"};
  margin-top: 4px;
`;

export const ActivityContent = styled.div`
  flex: 1;
`;

export const ActivityType = styled.span`
  font-weight: 600;
  color: #34495e;
`;

export const ActivityTime = styled.time`
  font-size: 14px;
  color: #999;
`;

export const ActivityDescription = styled.p`
  margin: 4px 0 0;
  font-size: 15px;
  color: #666;
`;

export const ChartSection = styled.div`
  margin-top: 40px;
`;