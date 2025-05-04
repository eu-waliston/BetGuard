import "./Admin.scss";
import React, { useState } from 'react';
import styled from 'styled-components';
import { Trash2, RefreshCw } from 'lucide-react';



import AdminLeftMenu from "../../components/MenuBars/LeftMenuAdmin";


const Container = styled.div`
  padding: 32px;
`;

const Title = styled.h2`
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

const SectionTitle = styled.h3`
  font-size: 18px;
  margin: 24px 0 16px;
  color: #f39300;
    font-family: "Roboto";
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #f9f9f9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
`;

const TH = styled.th`
  padding: 12px;
  background: #f39300;
  color: white;
  font-weight: 600;
  text-align: left;
    font-family: "Roboto";
`;

const TD = styled.td`
  padding: 12px;
  background: #fff;
  border-top: 1px solid #eee;
`;

const Button = styled.button`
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

const ActionBtn = styled.button`
  background: none;
  border: none;
  color: #f39300;
  cursor: pointer;
  margin-right: 8px;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: ${props => props.show ? "flex" : "none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 400px;
  text-align: center;
`;

const keysMock = [
    {
        id: 1,
        key: 'sdsdkdjskdjskdskdjsd',
        role: 'cliente',
        status: 'Ativa ✅',
        expires: '20/05/2025',
    }
];

const KeyManagementAdminPage = () => {

    const [showDelete, setShowDelete] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showEditKey, setShowEditKey] = useState(false);


    return (
        <>
            <AdminLeftMenu />
            <div className={"key__admin__component"} id="home__user">
                <Container>
                    <Title>Bem-vindo ao Painel de <span>Gestão de Chaves</span></Title>

                    <SectionTitle>Chaves Cadastradas</SectionTitle>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <div></div>
                        <Button onClick={() => setShowEdit(true)}>+ Nova Chave</Button>
                        {/* Modal Editar */}
                        <ModalOverlay show={showEdit}>
                            <Modal>
                                <h3>Editar Chave</h3>
                                <form style={{ marginTop: 20 }}>
                                    <label>
                                        Função:
                                        <select style={{ marginTop: 8, marginBottom: 12, padding: 8, width: '100%' }}>
                                            <option value="cliente">Cliente</option>
                                            <option value="admin">Admin</option>
                                            <option value="teste">Teste</option>
                                        </select>
                                    </label>

                                    <label>
                                        Nova Data de Expiração:
                                        <input
                                            type="date"
                                            style={{ marginTop: 8, marginBottom: 12, padding: 8, width: '100%' }}
                                        />
                                    </label>

                                    <label>
                                        Status:
                                        <select style={{ marginTop: 8, marginBottom: 20, padding: 8, width: '100%' }}>
                                            <option value="true">Ativa ✅</option>
                                            <option value="false">Inativa ❌</option>
                                        </select>
                                    </label>

                                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <Button onClick={() => setShowEdit(false)} type="button">Cancelar</Button>
                                        <Button type="submit" style={{ marginLeft: 10 }}>Salvar Alterações</Button>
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
                            {keysMock.map((item) => (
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
                </Container>
            </div>
        </>
    )
}

export default KeyManagementAdminPage;
