import styled from 'styled-components';

export const Container = styled.div`
  padding: 40px;
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
`;

export const Title = styled.h2`
  font-size: 22px;
  margin-bottom: 30px;
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
`;

export const Table = styled.table`
  border-collapse: collapse;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
`;

export const Thead = styled.thead`
  background: #f39300;
  color: white;
  font-weight: 300;

`;

export const Tbody = styled.tbody`
  background: #f9f9f9;
`;

export const Tr = styled.tr`
  border-bottom: 1px solid #ddd;
`;

export const Th = styled.th`
  padding: 14px;
  text-align: left;
`;

export const Td = styled.td`
  padding: 14px;
`;

export const ActionBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  margin-right: 8px;
  color: #f39300;
`;

export const AddUserButton = styled.button`
  background: #f39300;
  color: white;
  border: none;
  padding: 12px 20px;
  font-size: 15px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.08);
  margin-top: 20px;
  cursor: pointer;
`;