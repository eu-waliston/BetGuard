/* eslint-disable no-unused-vars */
import "./Admin.scss";
import React, { useState, useEffect } from 'react';
import { Trash2, RefreshCw } from 'lucide-react';

import axios from "axios";


import { format } from 'date-fns'; // para formatar datas
import ptBR from 'date-fns/locale/pt-BR'; // caso queira em português
import { differenceInDays } from 'date-fns';

import {
    KeyContainer,
    KeyTitle,
    SectionTitle,
    Table,
    TH,
    TD,
    Button,
    ActionBtn,
    ModalOverlay,
    Modal


} from "./adminStyledComponents"

import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";

const KeyManagementAdminPage = () => {


    const API_ROUTE = "http://localhost:1330"

    const [keys, setKeys] = useState([]);
    const [showDelete, setShowDelete] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showEditKey, setShowEditKey] = useState(false);

    const [role, setRole] = useState("cliente");
    const [days, setDays] = useState(30);
    const [status, setStatus] = useState(true);
    const [isCreating, setIsCreating] = useState(false);

    const [selectedRole, setSelectedRole] = useState('cliente');
    const [expireDays, setExpireDays] = useState(30);


    useEffect(() => {
        async function fetchKeys() {
            try {
                const response = await axios.get(`${API_ROUTE}/api/keys`);
                const transformed = response.data.map(item => ({
                    id: item.id,
                    key: item.key,
                    role: item.role,
                    status: item.isActive ? 'Ativa ✅' : 'Inativa ❌',
                    expires: format(new Date(item.expiresAt), 'dd/MM/yyyy', { locale: ptBR }),
                }));
                setKeys(transformed);
            } catch (error) {
                console.error('Erro ao buscar chaves:', error);
            }
        }

        fetchKeys();
    }, []);



    async function handleCreateKey(e) {
        e.preventDefault();
        setIsCreating(true);

        try {
            await axios.post(`${API_ROUTE}/api/keygen`, {
                role: selectedRole,  // Ex: 'cliente'
                days: parseInt(expireDays, 10), // Ex: 30
                userId: 1 // Ou algum valor fixo por enquanto, se você não estiver usando um usuário real
            });

            async function fetchKeys() {
                try {
                    const response = await axios.get(`${API_ROUTE}/api/keys`);
                    const transformed = response.data.map(item => ({
                        id: item.id,
                        key: item.key,
                        role: item.role,
                        status: item.isActive ? 'Ativa ✅' : 'Inativa ❌',
                        expires: format(new Date(item.expiresAt), 'dd/MM/yyyy', { locale: ptBR }),
                    }));
                    setKeys(transformed);
                } catch (error) {
                    console.error('Erro ao buscar chaves:', error);
                }
            }
            fetchKeys();
            setShowEdit(false);
        } catch (err) {
            console.error("Erro ao criar chave:", err);
            alert("Erro ao criar chave. Verifique o console.");
        } finally {
            setIsCreating(false);
        }
    }


    return (
        <>
            <AdminLeftMenu />
            <div className={"key__admin__component"} id="home__user">
                <KeyContainer>
                    <KeyTitle>Bem-vindo ao Painel de <span>Gestão de Chaves</span></KeyTitle>

                    <SectionTitle>Chaves Cadastradas</SectionTitle>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <div></div>
                        <Button onClick={() => setShowEdit(true)}>+ Nova Chave</Button>

                        {/* Modal Criar Chave */}
                        <ModalOverlay show={showEdit}>
                            <Modal>
                                <h3>Criar Nova Chave</h3>

                                <form onSubmit={handleCreateKey} style={{ marginTop: 20 }}>
                                    <label>
                                        Função:
                                        <select
                                            value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}
                                            style={{ marginTop: 8, marginBottom: 12, padding: 8, width: '100%' }}
                                        >
                                            <option value="cliente">Cliente</option>
                                            <option value="admin">Admin</option>
                                            <option value="teste">Teste</option>
                                        </select>
                                    </label>

                                    <label>
                                        Dias de validade:
                                        <input
                                            placeholder="Dias de expiração"
                                            type="number"
                                            value={expireDays}
                                            onChange={(e) => setDays(e.target.value)}
                                            style={{ marginTop: 8, marginBottom: 12, padding: 8, width: '100%' }}
                                            min={1}
                                        />
                                    </label>

                                    <label>
                                        Status:
                                        <select
                                            value={status}
                                            onChange={(e) => setExpireDays(e.target.value)}
                                            style={{ marginTop: 8, marginBottom: 20, padding: 8, width: '100%' }}
                                        >
                                            <option value="true">Ativa ✅</option>
                                            <option value="false">Inativa ❌</option>
                                        </select>
                                    </label>

                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <Button onClick={() => setShowEdit(false)} type="button">Cancelar</Button>
                                        <Button type="submit" style={{ marginLeft: 10 }} disabled={isCreating}>
                                            {isCreating ? 'Criando...' : 'Salvar Alterações'}
                                        </Button>
                                    </div>
                                </form>
                            </Modal>
                        </ModalOverlay>
                    </div>

                    <Table>
                        <thead>
                            <tr>
                                <TH>API Key</TH>
                                <TH>Função</TH>
                                <TH>Status</TH>
                                <TH>Expira em</TH>
                                <TH>Ações</TH>
                            </tr>
                        </thead>
                        <tbody>
                            {keys.map((item) => (
                                <tr key={item.id}>
                                    <TD>{item.key}</TD>
                                    <TD>{item.role}</TD>
                                    <TD>{item.status}</TD>
                                    <TD>{item.expires}</TD>
                                    <TD>
                                        <ActionBtn onClick={() => setShowEdit(true)} title="Editar"><RefreshCw size={18} /></ActionBtn>
                                        <ActionBtn onClick={() => setShowDelete(true)} title="Deletar"><Trash2 size={18} /></ActionBtn>
                                    </TD>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

                    {/* Modal Deletar */}
                    <ModalOverlay show={showDelete}>
                        <Modal>
                            <h3>Deseja deletar esta chave?</h3>
                            <p>Esta ação não poderá ser desfeita.</p>
                            <div style={{ marginTop: 20 }}>
                                <Button onClick={() => setShowDelete(false)}>Cancelar</Button>
                                <Button style={{ marginLeft: 10, background: "#e74c3c" }}>Deletar</Button>
                            </div>
                        </Modal>
                    </ModalOverlay>

                    {/* Modal Editar */}
                    <ModalOverlay show={showEditKey}>
                        <Modal>
                            <h3>Nova Chave ou Edição</h3>
                            <p>(Ações de criar ou editar chave aqui)</p>
                            <div style={{ marginTop: 20 }}>
                                <Button onClick={() => setShowEditKey(false)}>Fechar</Button>
                            </div>
                        </Modal>
                    </ModalOverlay>
                </KeyContainer>
            </div>
        </>
    )
}

export default KeyManagementAdminPage;
