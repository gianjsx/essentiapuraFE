import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import InputFieldText from "./InputFieldText";
import { usePerfum } from "../context/ContextPerfum";
import { useState } from "react";
import { notify } from "../utils/utils";

const schema2 = z.object({
  name: z.string().min(3, "Nombre Requerido"),
  imagen: z.any().refine((file) => file && file.length > 0, "File is required"),
});

const FormBrands = () => {
  const { brands, perfumTOUD, saveBrand, getBrands } = usePerfum();
  const [selectedFile, setSelectedFile] = useState(null);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema2),
    defaultValues: perfumTOUD || {},
  });

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <div className="ContentFormBrand">
      FormBrands
      <form
        onSubmit={handleSubmit(async (data) => {
          const res = await saveBrand(data, selectedFile);
          if (!res.ok) {
            notify(res.message, false);
            return reset();
          }
          getBrands();
          notify(res.message, true);
        })}
      >
        <InputFieldText
          lblName={"Name"}
          inputName={"name"}
          inputType={"text"}
          register={register}
          errors={errors}
        />

        <label className="lblFile">
          Imagen
          <div className="customFileInput">
            <input
              className="inputFile"
              type="file"
              {...register("imagen")}
              id="imagen"
              onChange={handleFileChange}
            />
            <span htmlFor="imagen" className="btnFileInput">
              Subir Imagen
            </span>
          </div>
          {errors.imagen && <p>{errors.imagen.message}</p>}
        </label>
        <button type="submit" className="bntSubmitPerfums">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormBrands;
