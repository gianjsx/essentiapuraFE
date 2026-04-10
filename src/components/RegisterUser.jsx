import InputFieldText from "./InputFieldText";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePerfum } from "../context/ContextPerfum";
import { notify } from "../utils/utils";

const schema = z.object({
  userName: z.string().min(3, "Username is required"),
  password: z.string().min(5, "Password is required"),
  role: z.string().min(1, "Role is required"),
});

const RegisterUser = () => {
  const { registerUser } = usePerfum();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <form
      className="loginComponent"
      onSubmit={handleSubmit(async (data) => {
        try {
          const res = await registerUser(data);
          if (!res.ok) {
            reset();
            return notify("Error resgistring user", false);
          } else {
            reset();
            console.log(res.result);
            return notify("User registered successfully", true);
          }
        } catch (error) {
          return notify("Error resgistring user", false);
        }
      })}
    >
      <InputFieldText
        lblName={"Usuario"}
        inputName={"userName"}
        inputType={"text"}
        register={register}
        errors={errors}
      />
      <InputFieldText
        lblName={"Password"}
        inputName={"password"}
        inputType={"password"}
        register={register}
        errors={errors}
      />
      <select name="role" id="role" {...register("role")} errors={errors.role}>
        <option value="">Select a role</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="user">User</option>
      </select>
      {errors.role && <p className="errorLbl">{errors.role.message}</p>}
      <button className="btnLogin" type="submit">
        Register
      </button>
    </form>
  );
};

export default RegisterUser;
