import { useState } from "react";

const InputFieldText = ({
  lblName,
  inputName,
  inputType,
  register,
  errors,
  perfumTOUD,
}) => {
  return (
    <label className="lblInput">
      {`${lblName}:`}
      <input
        className="inputtxtname"
        type={inputType}
        {...register(inputName)}
        placeholder={`${lblName}`}
        // value={perfumTOUD ? perfumTOUD[inputName] : ""}
      />
      {errors[inputName] && (
        <p className="errorLbl">{errors[inputName].message}</p>
      )}
    </label>
  );
};

export default InputFieldText;
