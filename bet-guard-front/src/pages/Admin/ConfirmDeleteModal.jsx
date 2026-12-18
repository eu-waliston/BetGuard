import React from "react";

export default function ConfirmDeleteModal({ username, onConfirm, onCancel }) {
  return (
    <div
      role="presentation"
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "grid",
        placeItems: "center",
        background: "rgba(0, 0, 0, 0.55)",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        onClick={(event) => event.stopPropagation()}
        style={{
          width: "min(420px, calc(100vw - 32px))",
          padding: 24,
          borderRadius: 12,
          background: "#fff",
          color: "#222",
        }}
      >
        <h2 id="confirm-delete-title">Excluir usuário</h2>
        <p>Tem certeza de que deseja excluir {username}?</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button type="button" onClick={onCancel}>Cancelar</button>
          <button type="button" onClick={onConfirm}>Confirmar exclusão</button>
        </div>
      </section>
    </div>
  );
}
