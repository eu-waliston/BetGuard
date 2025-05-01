import React, { useState } from 'react';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Modal = styled.div`
  background: white;
  padding: 32px;
  border-radius: 12px;
  width: 400px;
`;

const Field = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-weight: 500;
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const Btn = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
`;

const SaveBtn = styled(Btn)`
  background: #f39300;
  color: white;
`;

const CancelBtn = styled(Btn)`
  background: #ccc;
`;

export default function CreateUserModal({ onClose, onSave }) {
    const [form, setForm] = useState({
        username: '',
        role: 'cliente',
        status: 'ativo',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = () => {
        const newUser = {
            ...form,
            createdAt: new Date().toLocaleDateString("pt-BR"),
        };
        onSave(newUser);
    };

    return (
        <Overlay>
            <Modal>
                <h3 style={{ marginBottom: 20, color: '#f39300' }}>Cadastrar Novo Usuário</h3>

                <Field>
                    <Label>Nome de Usuário</Label>
                    <Input name="username" value={form.username} onChange={handleChange} />
                </Field>

                <Field>
                    <Label>Papel</Label>
                    <Select name="role" value={form.role} onChange={handleChange}>
                        <option value="admin">Admin</option>
                        <option value="cliente">Cliente</option>
                    </Select>
                </Field>

                <Field>
                    <Label>Status</Label>
                    <Select name="status" value={form.status} onChange={handleChange}>
                        <option value="ativo">Ativo</option>
                        <option value="inativo">Inativo</option>
                    </Select>
                </Field>

                <Buttons>
                    <CancelBtn onClick={onClose}>Cancelar</CancelBtn>
                    <SaveBtn onClick={handleSubmit}>Salvar</SaveBtn>
                </Buttons>
            </Modal>
        </Overlay>
    );
}
