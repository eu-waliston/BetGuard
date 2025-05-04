import styled from 'styled-components';


//HOME ADMIN PAGE

export const Container = styled.div`
  padding: 32px;
`;

export const Title = styled.h1`
  font-size: 20px;
  font-weight: 500;
  color: #333;
  margin-bottom: 20px;
  font-family: "Roboto";
  font-weight: 400;
  span {
    color: #f39300;
    font-weight: bold;
    font-family: "Roboto";
  }
`;

export const Content = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
`;

export const CardBox = styled.div`
  background: #f7f7f7;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

export const Card = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.08);
`;

export const Info = styled.div`
  font-size: 15px;
  font-family: "Roboto";
  font-weight: 300;
  span {
    display: block;
    font-weight: 300;
    font-size: 16px;
  }
`;

export const ChartBox = styled.div`
  flex: 1;
  min-width: 400px;
`;


// KEY MANANGEMENT STYLED COMPONENTS

export const KeyContainer = styled.div`
  padding: 32px;
`;

export const KeyTitle = styled.h2`
  font-size: 22px;
  margin-bottom: 16px;
  color: #333;
  font-family: "Roboto";
    font-weight: 400;
  span {
    color: #f39300;
    font-weight: bold;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 18px;
  margin: 24px 0 16px;
  color: #f39300;
    font-family: "Roboto";
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #f9f9f9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
`;

export const TH = styled.th`
  padding: 12px;
  background: #f39300;
  color: white;
  font-weight: 600;
  text-align: left;
    font-family: "Roboto";
`;

export const TD = styled.td`
  padding: 12px;
  background: #fff;
  border-top: 1px solid #eee;
`;

export const Button = styled.button`
  background: #f39300;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    background: #d87e00;
  }
`;

export const ActionBtn = styled.button`
  background: none;
  border: none;
  color: #f39300;
  cursor: pointer;
  margin-right: 8px;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: ${props => props.show ? "flex" : "none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const Modal = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 400px;
  text-align: center;
`;

//ADMIN CTIVITIES STYLED COMPONENTS


export const UserContainer = styled.div`
  padding: 40px;
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
`;

export const UserTitle = styled.h2`
  font-size: 22px;
  margin-bottom: 30px;
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
`;

export const UserTable = styled.table`
  border-collapse: collapse;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
`;

export const UserThead = styled.thead`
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

export const UserActionBtn = styled.button`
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