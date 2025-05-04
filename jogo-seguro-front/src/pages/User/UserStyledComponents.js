import styled from 'styled-components';



// CREATE USER STYLED COMPONENTS
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Modal = styled.div`
  background: white;
  padding: 32px;
  border-radius: 12px;
  width: 400px;
`;

export const Field = styled.div`
  margin-bottom: 16px;
`;

export const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 6px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

export const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

export const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

export const Btn = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
`;

export const SaveBtn = styled(Btn)`
  background: #f39300;
  color: white;
`;

export const CancelBtn = styled(Btn)`
  background: #ccc;
`;


//KEYS USER PAGE STYLED COMPONENTS

export const PageWrapper = styled.div`
  padding: 32px;
  font-family: 'Roboto', sans-serif;
`;

export const Title = styled.h2`
  font-weight: 500;
  font-size: 22px;
  color: #f39300;
  margin-bottom: 16px;
`;

export const Subtitle = styled.p`
  font-size: 18px;
  margin-bottom: 12px;
  span {
    font-weight: 600;
    color: ${props => (props.active ? 'green' : 'red')};
  }
`;

export const KeyContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ApiKeyInput = styled.input`
  background: #e0e0e0;
  border: none;
  border-radius: 6px;
  padding: 10px;
  font-size: 16px;
  width: 350px;
  color: #333;
  font-family: monospace;
`;

export const CopyButton = styled.button`
  background: none;
  border: none;
  color: #f39300;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    transform: scale(1.05);
  }
`;

export const RequestButton = styled.button`
  background: #f39300;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 12px;

  &:hover {
    background: #e67e00;
  }
`;