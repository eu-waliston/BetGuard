import styled from 'styled-components';

export const PageWrapper = styled.div`
  padding: 32px;
  font-family: 'Roboto', sans-serif;
`;

export const Title = styled.h2`
  font-weight: 400;
  font-size: 24px;
  margin-bottom: 24px;
  font-weight: 300;
  span {
    color: #f39300;
    font-weight: 500;
  }
`;

export const Section = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  margin-bottom: 40px;
`;

export const ChartContainer = styled.div`
  flex: 1;
  min-width: 300px;
  max-width: 600px;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
`;

export const SubTitle = styled.h3`
  color: #f39300;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 12px;
`;

export const GenerateButton = styled.button`
  background-color: #f39300;
  color: white;
  padding: 14px 28px;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;