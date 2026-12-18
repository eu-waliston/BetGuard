import React, { useState } from "react";
import {
  Overlay, Modal, Field, Label, Input, Select, Buttons, SaveBtn, CancelBtn
} from "./UserStyledComponents";

export default function CreateUserModal({ onClose, onSave, initialData }) {
  const isEditing = Boolean(initialData);
  const [form, setForm] = useState({
    username: initialData?.username || "",
    email: initialData?.email || "",
    password: "",
    role: initialData?.role || "user",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.username.trim() || !form.email.trim() || (!isEditing && !form.password)) {
      alert("Preencha usuário, e-mail e senha.");
      return;
    }
    onSave({
      username: form.username.trim(),
      email: form.email.trim(),
      role: form.role,
      ...(form.password ? { password: form.password } : {}),
    });
  };

  return (
    <Overlay>
      <Modal>
        <h3 style={{ marginBottom: 20, color: "#f39300" }}>
          {isEditing ? "Editar usuário" : "Cadastrar novo usuário"}
        </h3>
        <Field>
          <Label>Nome de usuário</Label>
          <Input name="username" value={form.username} onChange={handleChange} required />
        </Field>
        <Field>
          <Label>E-mail</Label>
          <Input name="email" type="email" value={form.email} onChange={handleChange} required />
        </Field>
        <Field>
          <Label>{isEditing ? "Nova senha (opcional)" : "Senha inicial"}</Label>
          <Input name="password" type="password" value={form.password} onChange={handleChange} required={!isEditing} minLength={8} />
        </Field>
        <Field>
          <Label>Papel</Label>
          <Select name="role" value={form.role} onChange={handleChange}>
            <option value="user">Usuário</option>
            <option value="admin">Administrador</option>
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
