import React from "react";
import { useForm } from "react-hook-form";
import iconIMG from './jogo_seguro_IA_logo.png';
import "./User.scss";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../../config/api";

const Register = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(API_URL + "/api/register", {
        username: data.usuario,
        email: data.email,
        password: data.senha
      });

      console.log("Usuário registrado com sucesso:", response.data);
      alert("Usuário cadastrado com sucesso!");
      navigate("/"); // Redireciona para o login após cadastro
    } catch (error) {
      console.error("Erro ao registrar usuário:", error);
      alert("Erro ao registrar usuário. Verifique os dados.");
    }
  };

  return (
    <div className="form-container">
      <div className="a-side">
        <img src={iconIMG} alt="logo" className="logo"/>
      </div>
      <div className="b-side">
        <h3 className="greetings">Registre-se aqui!</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("usuario")} placeholder="Usuário" required />
          <input {...register("email")} placeholder="Email" type="email" required />
          <input {...register("senha")} placeholder="Senha" type="password" required />
          <button type="submit">Cadastrar</button>
        </form>

        <h4 className="new__account">
          Já tem uma conta? &nbsp;
          <span><Link className="span-res" to={"/"}>Fazer login</Link></span>
        </h4>
      </div>
    </div>
  );
};

export default Register;
