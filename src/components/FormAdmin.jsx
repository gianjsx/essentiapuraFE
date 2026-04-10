import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePerfum } from "../context/ContextPerfum";
import { useState } from "react";
import { notify } from "../utils/utils";
import InputFieldText from "../components/InputFieldText";

const schema = z.object({
  name: z.string().min(3, "Nombre es requerido"),
  description: z.string().min(5, "Descripcion es requerido"),
  price: z.coerce.number().min(1, "Precio es necesario"),
  priceDecant: z.coerce.number().min(1, "Precio del Decant es necesario"),
  quantity: z.coerce.number().min(1, "Cantidad es requerida"),
  topNotes: z.string().min(5, "Notas de salida es necesario"),
  middleNotes: z.string().min(5, "Notas de corazon es necesario"),
  baseNotes: z.string().min(5, "Notas de fondo es necesario"),
  brand: z.string().min(1, "La marca es necesaria"),
  is100ml: z.boolean(),
  isDecant: z.boolean(),
  // imagen: z.any().refine((file) => file && file.length > 0, "File is required"),
  imagen: z.any().optional(),
});

const FormAdmin = ({ setIsModalOpen, setModalUpdate, perfumTOUD }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: perfumTOUD || {},
  });
  const { savePerfum, brands, getPerfums, updatePerf } = usePerfum();

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    console.log(e.target.files[0]);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit(async (data) => {
          if (!setModalUpdate) {
            const res = await savePerfum(data, selectedFile);
            console.log(res);
            if (!res.ok) {
              // console.log(res.message);
              return notify(res.message, false);
            }
            getPerfums();
            reset();
            // console.log(res.message);
            return notify(res.message, true);
          }
          const res = await updatePerf(perfumTOUD._id, data, selectedFile);
          res.ok ? notify(res.message, true) : notify(res.message, false);
          setModalUpdate(false);
          setIsModalOpen(false);
          reset();
          getPerfums();
          return;
        })}
      >
        <div className="formDiv">
          <div className="formDiv1">
            <InputFieldText
              lblName={"Name"}
              inputName={"name"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <label className="lblInput">
              Description:
              <textarea
                {...register("description")}
                placeholder="Description"
              />
              {errors.description && <p>{errors.description.message}</p>}
            </label>
            <InputFieldText
              lblName={"Price"}
              inputName={"price"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <InputFieldText
              lblName={"Price Decant"}
              inputName={"priceDecant"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <InputFieldText
              lblName={"Quantity"}
              inputName={"quantity"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
          </div>

          <div className="formDiv2">
            <InputFieldText
              lblName={"Top Notes"}
              inputName={"topNotes"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <InputFieldText
              lblName={"Middle Notes"}
              inputName={"middleNotes"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <InputFieldText
              lblName={"Base Notes"}
              inputName={"baseNotes"}
              inputType={"text"}
              register={register}
              errors={errors}
              perfumTOUD={perfumTOUD}
            />
            <label className="lblDiff">
              100ml:
              <input
                className="chckbx"
                type="checkbox"
                {...register("is100ml")}
                defaultChecked={perfumTOUD?.is100ml}
              />
              {errors.is100ml && <p>{errors.is100ml.message}</p>}
            </label>
            <label className="lblDiff">
              Decants:
              <input
                className="chckbx"
                type="checkbox"
                {...register("isDecant")}
                defaultChecked={perfumTOUD?.isDecant}
              />
              {errors.isDecant && <p>{errors.isDecant.message}</p>}
            </label>
            <label className="lblInput">
              Brand:
              <select
                className="cbxBrand"
                name="perfumBrand"
                id="perfumBrand"
                {...register("brand")}
                defaultValue={perfumTOUD?.brand}
              >
                {brands?.brand.map((bran) => (
                  <option key={bran._id} value={bran.name}>
                    {bran.name}
                  </option>
                ))}
              </select>
              {errors.brand && <p>{errors.brand.message}</p>}
            </label>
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
          </div>
        </div>

        {/* <button type="submit" className="bntSubmitPerfums">
          {setModalUpdate ? "Actulizar" : "Submit"}
        </button> */}
        {setModalUpdate ? (
          <button type="submit" className="bntSubmitPerfums">
            {setModalUpdate ? "Actulizar" : "Submit"}
          </button>
        ) : (
          <button type="submit" className="bntSubmitPerfums">
            {setModalUpdate ? "Actulizar" : "Submit"}
          </button>
        )}
        {setIsModalOpen && (
          <button
            className="btnDelete"
            onClick={() => {
              setModalUpdate(false);
              setIsModalOpen(false);
            }}
          >
            Cancelar
          </button>
        )}
      </form>
    </div>
  );
};

export default FormAdmin;
