import React from "react";
import { useForm } from "react-hook-form";
import { FaLock, FaUserAlt } from "react-icons/fa"
import iconIMG from './jogo_seguro_IA_logo.png';

import "./User.scss";
import { Link } from "react-router-dom";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => console.log(data);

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
          <input {...register("usuario")} placeholder="Senha" type="password" />
          <p ><Link className="rs" to={"/jogo-seguro-ai/recover"}>esqueceu a senha?</Link></p>
          <Link to={"/jogo-seguro-ai/user-home-page"}>
            <button type="submit">Entrar</button>
          </Link>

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