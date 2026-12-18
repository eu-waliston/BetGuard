import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../config/api";
import "./Admin.scss";
import { Pencil, Trash2 } from 'lucide-react';
import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import CreateUserModal from '../User/CreateUserModal';
import {
    Tr,
    Th,
    Td,
    ActionBtn,
    Table,
    Tbody,
    Thead,
    Title,
    Container
} from "./userManagementStyledComponents.js"

const UserManagementAdminPage = () => {
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [userToDelete, setUserToDelete] = useState(null); // Alterado de deleteIndex para objeto

    const fetchUsers = async () => {
        try {
            const response = await axios.get(API_URL + "/api/users");
            setUsers(response.data);
        } catch (err) {
            console.error("Erro ao buscar usuários:", err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (userData) => {
        try {
            if (editingUser) {
                await axios.put(API_URL + "/api/users/" + editingUser.id, userData);
            } else {
                await axios.post(API_URL + "/api/users", userData);
            }
            fetchUsers();
            setShowModal(false);
            setEditingUser(null);
        } catch (err) {
            console.error("Erro ao salvar usuário:", err);
            alert(err.response?.data?.error || "Não foi possível salvar o usuário.");
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setShowModal(true);
    };

    const handleDelete = async () => {
        if (userToDelete) {
            try {
                await axios.delete(API_URL + "/api/users/" + userToDelete.id);
                fetchUsers();
                setUserToDelete(null);
            } catch (err) {
                console.error("Erro ao deletar usuário:", err);
                alert(err.response?.data?.error || "Não foi possível excluir o usuário.");
            }
        }
    };

    return (
        <>
            <AdminLeftMenu />
            <div className={"user_management__admin__component"} id="home__user">
                <Container>
                    <Title>Bem-Vindo ao Painel de <strong style={{ color: '#f39300' }}>Gestão de Usuários</strong></Title>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <h3 style={{ color: "#f39300", margin: 0 }}>Usuários Cadastrados</h3>
                        <button type="button" onClick={() => { setEditingUser(null); setShowModal(true); }}>Adicionar usuário</button>
                    </div>

                    <Table>
                        <Thead>
                            <Tr>
                                <Th>Nome do Usuário</Th>
                                <Th>Papel</Th>
                                <Th>Email</Th>
                                <Th>Ações</Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                            {users.map((user) => (
                                <Tr key={user.id}>
                                    <Td>{user.username}</Td>
                                    <Td>{user.role}</Td>
                                    <Td>{user.email}</Td>
                                    <Td>
                                        <ActionBtn onClick={() => handleEdit(user)}><Pencil size={18} /></ActionBtn>
                                        <ActionBtn onClick={() => setUserToDelete(user)}><Trash2 size={18} /></ActionBtn>
                                    </Td>
                                </Tr>
                            ))}
                        </Tbody>
                    </Table>

                    {showModal && (
                        <CreateUserModal
                            onClose={() => { setEditingUser(null); setShowModal(false); }}
                            onSave={handleAddUser}
                            initialData={editingUser}
                        />
                    )}

                    {userToDelete && (
                        <ConfirmDeleteModal
                            username={userToDelete.username}
                            onConfirm={handleDelete}
                            onCancel={() => setUserToDelete(null)}
                        />
                    )}
                </Container>
            </div>
        </>
    )
};

export default UserManagementAdminPage;
