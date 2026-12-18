/* eslint-disable no-unused-vars */
import "./Admin.scss";
import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

import axios from "axios";
import { API_URL } from "../../config/api";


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



    const [keys, setKeys] = useState([]);
    const [showDelete, setShowDelete] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [selectedKey, setSelectedKey] = useState(null);

    const [isCreating, setIsCreating] = useState(false);

    const [selectedRole, setSelectedRole] = useState('cliente');
    const [expireDays, setExpireDays] = useState(30);


    useEffect(() => {
        async function fetchKeys() {
            try {
                const response = await axios.get(`${API_URL}/api/keys`);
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
            await axios.post(`${API_URL}/api/keygen`, {
                role: selectedRole,  // Ex: 'cliente'
                days: parseInt(expireDays, 10), // Ex: 30
                userId: Number(localStorage.getItem("userId"))
            });

            async function fetchKeys() {
                try {
                    const response = await axios.get(`${API_URL}/api/keys`);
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
                                            onChange={(e) => setExpireDays(e.target.value)}
                                            style={{ marginTop: 8, marginBottom: 12, padding: 8, width: '100%' }}
                                            min={1}
                                        />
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
                                        <ActionBtn onClick={() => { setSelectedKey(item); setShowDelete(true); }} title="Desativar" disabled={!item.status.startsWith("Ativa")}><Trash2 size={18} /></ActionBtn>
                                    </TD>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

                    {/* Modal Deletar */}
                    <ModalOverlay show={showDelete}>
                        <Modal>
                            <h3>Desativar esta chave?</h3>
                            <p>A chave deixará de ser considerada ativa.</p>
                            <div style={{ marginTop: 20 }}>
                                <Button onClick={() => { setShowDelete(false); setSelectedKey(null); }}>Cancelar</Button>
                                <Button onClick={async () => {
                                    try {
                                        await axios.patch(API_URL + "/api/keys/" + selectedKey.id + "/status", { isActive: false });
                                        const response = await axios.get(API_URL + "/api/keys");
                                        setKeys(response.data.map(item => ({
                                            id: item.id,
                                            key: item.key,
                                            role: item.role,
                                            status: item.isActive ? "Ativa" : "Inativa",
                                            expires: format(new Date(item.expiresAt), "dd/MM/yyyy", { locale: ptBR }),
                                        })));
                                        setShowDelete(false);
                                        setSelectedKey(null);
                                    } catch (error) {
                                        alert(error.response?.data?.error || "Não foi possível desativar a chave.");
                                    }
                                }} style={{ marginLeft: 10, background: "#e74c3c" }}>Desativar</Button>
                            </div>
                        </Modal>
                    </ModalOverlay>


                </KeyContainer>
            </div>
        </>
    )
}

export default KeyManagementAdminPage;
