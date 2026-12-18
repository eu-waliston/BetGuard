import React from "react";
import { useForm } from "react-hook-form";
import { FaLock, FaUserAlt } from "react-icons/fa";
import iconIMG from './jogo_seguro_IA_logo.png';
import "./User.scss";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${API_URL}/api/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: data.usuario,
          password: data.senha,
          role: data.role
        })
      });

      const result = await response.json();


      if (!response.ok) {
        alert(result.message || result.error || "Erro ao fazer login");
        return;
      }

      // ✅ Salvar dados no localStorage ou sessionStorage
      localStorage.setItem("token", result.token);
      localStorage.setItem("userId", result.userId);
      if (result.username) localStorage.setItem("username", result.username);
      localStorage.setItem("role", result.role);

      // ✅ Redirecionamento por role
      if (result.role === "admin") {
        navigate("/jogo-seguro-ai/admin-home-page");
      } else {
        navigate("/jogo-seguro-ai/user-home-page");
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert("Erro ao conectar com o servidor");
    }
  };

  return (
    <div className="form-container">
      <div className="a-side">
        <img src={iconIMG} alt="logo" className="logo" />
      </div>
      <div className="b-side">
        <h3 className="greetings">Jogo Seguro IA</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FaUserAlt className="icon-style" />
          <input {...register("usuario")} placeholder="Usuario" />
          <FaLock className="icon-style" />
          <input {...register("senha")} placeholder="Senha" type="password" />
          <p><Link className="rs" to={"/jogo-seguro-ai/recover"}>esqueceu a senha?</Link></p>

          <button type="submit">Entrar</button>
        </form>

        <h4 className="new__account">
          Ainda não é usuario ? &nbsp;
          <span><Link className="span-res" to={"/jogo-seguro-ai/register"}>crie sua conta</Link></span>
        </h4>
      </div>
    </div>
  );
};

export default Login;
