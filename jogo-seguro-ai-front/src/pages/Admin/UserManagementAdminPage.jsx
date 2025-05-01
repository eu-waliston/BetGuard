import React, { useState } from "react";
import "./Admin.scss";
import styled from 'styled-components';
import { Pencil, Trash2 } from 'lucide-react';
import CreateUserModal from '../User/CreateUserModal'; 


import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

const Container = styled.div`
  padding: 40px;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
`;

const Title = styled.h2`
  font-size: 22px;
  margin-bottom: 30px;
`;

const Table = styled.table`
  border-collapse: collapse;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
`;

const Thead = styled.thead`
  background: #f39300;
  color: white;
`;

const Tbody = styled.tbody`
  background: #f9f9f9;
`;

const Tr = styled.tr`
  border-bottom: 1px solid #ddd;
`;

const Th = styled.th`
  padding: 14px;
  text-align: left;
`;

const Td = styled.td`
  padding: 14px;
`;

const ActionBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  margin-right: 8px;
  color: #f39300;
`;

const AddUserButton = styled.button`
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

// Dados simulados
const mockUsers = [
    {
        username: 'user1',
        role: 'admin',
        status: 'ativo',
        createdAt: '01/04/2025',
    },
    {
        username: 'clienteTeste',
        role: 'cliente',
        status: 'ativo',
        createdAt: '10/04/2025',
    },
];

const UserManagementAdminPage = () => {

    const [users, setUsers] = useState([
        { username: 'user1', role: 'admin', status: 'ativo', createdAt: '01/04/2025' },
        { username: 'clienteTeste', role: 'cliente', status: 'ativo', createdAt: '10/04/2025' },
    ]);

    const [showModal, setShowModal] = useState(false);

    const handleAddUser = (newUser) => {
        setUsers([...users, newUser]);
        setShowModal(false);
    };


    return (
        <>
            <AdminLeftMenu />
            <div className={"user_management__admin__component"} id="home__user">
                <Container>
                    <Title>Bem-Vindo ao Painel de <strong style={{ color: '#f39300' }}>Gestão de Usuários</strong></Title>

                    <h3 style={{ color: '#f39300', marginBottom: 16 }}>Usuários Cadastrados</h3>

                    <Table>
                        <Thead>
                            <Tr>
                                <Th>Nome do Usuário</Th>
                                <Th>Papel</Th>
                                <Th>Status</Th>
                                <Th>Criado em</Th>
                                <Th>Ações</Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                            {users.map((user, idx) => (
                                <Tr key={idx}>
                                    <Td>{user.username}</Td>
                                    <Td>{user.role}</Td>
                                    <Td>{user.status}</Td>
                                    <Td>{user.createdAt}</Td>
                                    <Td>
                                        <ActionBtn><Pencil size={18} /></ActionBtn>
                                        <ActionBtn><Trash2 size={18} /></ActionBtn>
                                    </Td>
                                </Tr>
                            ))}
                        </Tbody>
                    </Table>

                    <AddUserButton onClick={() => setShowModal(true)}>
                        Cadastrar Novo Usuário
                    </AddUserButton>

                    {showModal && <CreateUserModal onClose={() => setShowModal(false)} onSave={handleAddUser} />}
                </Container>
            </div>
        </>
    )
}

export default UserManagementAdminPage;
