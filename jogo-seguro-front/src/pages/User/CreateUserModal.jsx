import React, { useState } from 'react';
import {
  Overlay,
  Modal,
  Field,
  Label,
  Input,
  Select,
  Buttons,
  SaveBtn,
  CancelBtn
} from "./UserStyledComponents"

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
