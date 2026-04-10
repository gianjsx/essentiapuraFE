import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod";
import { usePerfum } from "../context/ContextPerfum";
import {useNavigate} from "react-router-dom";
import { notify } from "../utils/utils";

const schema = z.object({
    userName: z.string().min(3, "Usuario es requerido"),
    password: z.string().min(5, "Password es requerido"),
})

const LoginComponent = () => {
  const { register, reset,handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })
  const { logIn } = usePerfum();
  const navigate = useNavigate();

  return (
    <form className="loginComponent"
    onSubmit={handleSubmit(async (data) => {      
      const res = await logIn(data);
      if(!res.ok){
        reset()
        return notify("Error with the credentials", false);
      } else {
        navigate("/admin");
        return notify("Logged in successfully", true);
      }
    })}>
        <label htmlFor="userName">Usuario</label>
        <input {...register("userName")} errors={errors.userName} className="inputtxtname" type="text" id="userName" placeholder="Usuario"/>
        {errors.userName && <p className="errorLbl">{errors.userName.message}</p>}
        <label htmlFor="password">Password</label>
        <input {...register("password")} errors={errors.password} className="inputtxtname" type="password" id="password" placeholder="Password"/>
        {errors.password && <p className="errorLbl">{errors.password.message}</p>}
        <button className="btnLogin"  type="submit">Login</button>
    </form>
  )
}

export default LoginComponent