import React from "react";
import { useForm } from "react-hook-form";
import "./User.scss";
import iconIMG from './jogo_seguro_IA_logo.png';

const Login = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => console.log(data);

  //assim que a pessoa clicar no botão aparecer um pop up dizendo que tudo foi enviado para o email
  //apos ação enviar a pessoa praa a area de login

  return (
    <div className="form-container">
      <div className="a-side">
        <img src={iconIMG} alt="logo" className="logo" />
      </div>
      <div className="b-side">
        <h3 className="greetings">Esqueceu a sua senha ? <br /> não se preocupe !</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="email" {...register("Email")} placeholder="Email" />
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  );
};

export default Login;