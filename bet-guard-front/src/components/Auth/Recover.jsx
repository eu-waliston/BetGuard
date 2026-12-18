import React from "react";
import { useForm } from "react-hook-form";
import "./User.scss";
import iconIMG from './jogo_seguro_IA_logo.png';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../../config/api";

const RecoverPassword = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await axios.post(API_URL + "/api/recover-password", {
        email: data.email
      });

      alert("Solicitação enviada ao administrador. Aguarde o contato por e-mail.");
      reset();
      navigate("/");
    } catch (error) {
      console.error("Erro ao enviar solicitação de recuperação:", error);
      alert("Erro ao enviar solicitação. Verifique o e-mail e tente novamente.");
    }
  };

  return (
    <div className="form-container">
      <div className="a-side">
        <img src={iconIMG} alt="logo" className="logo" />
      </div>
      <div className="b-side">
        <h3 className="greetings">Esqueceu a sua senha? <br /> Não se preocupe!</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            type="email"
            {...register("email", { required: true })}
            placeholder="Digite seu email"
          />
          <button type="submit">Enviar</button>
        </form>
        <p style={{ marginTop: '10px' }}>
          <Link to="/">Voltar para login</Link>
        </p>
      </div>
    </div>
  );
};

export default RecoverPassword;
