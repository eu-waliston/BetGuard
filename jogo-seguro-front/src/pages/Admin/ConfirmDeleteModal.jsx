// src/components/User/ConfirmDeleteModal.jsx
import React, {useEffect, useState} from 'react';
import {
    Overlay,
    Modal,
    Buttons,
    SaveBtn,
    CancelBtn
} from "./UserStyledComponents";

export default function ConfirmDeleteModal({username, onConfirm, onCancel}) {
    // Adicione ao seu useState
    const [userToDelete, setUserToDelete] = useState(null);
    const [userId, setUserId] = useState(null);

// Altere o handleClick do botão de deletar
    const openDeleteModal = (user) => {
        setUserToDelete(user);
        setShowDeleteModal(true);
    };

// Altere o método de deleção
    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:1330/api/users/${userToDelete.userId}`);
            setUsers(users.filter(u => u.id !== userToDelete.id));
            setShowDeleteModal(false);
            setUserToDelete(null);
        } catch (error) {
            console.error("Erro ao deletar usuário:", error);
        }
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userId'));
        if (user) {
            setUserId(user);
        }
    }, []);

    return (
        <Overlay>
            <Modal>
                <h3 style={{marginBottom: 20, color: '#f39300'}}>Confirmar Exclusão</h3>
                <p style={{marginBottom: 20}}>
                    Tem certeza que deseja <strong>deletar</strong> o usuário <strong>{username}</strong>?
                </p>

                <Buttons>
                    <CancelBtn onClick={onCancel}>Cancelar</CancelBtn>
                    <SaveBtn onClick={onConfirm} style={{backgroundColor: '#d9534f'}}>Deletar</SaveBtn>
                </Buttons>
            </Modal>
        </Overlay>
    );
}
