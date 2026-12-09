import "../styles/students.scss";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "../context/app.context";

const GENDERS = ["male", "female"];

const studentSchema = z.object({
  name: z.string().min(1, "Please fill the name").min(3, "Name should be 3 char long!").max(50, "Max length is 50!").trim(),
  email: z.string().email("Invalid email address").toLowerCase(),
  gender: z.enum(GENDERS, {
    errorMap: () => ({ message: "Please select a valid gender" }),
  }),
  age: z.number("Please enter your age!").min(18, "Age should be greater than 18!").max(60, "Age should be less than 60."),
});

const Students = () => {
  const { students, setStudents } = useAppStore();

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: "",
      email: "",
      gender: "",
      age: "",
    },
  });

  const errors = formState.errors;

  const onSubmit = (data) => {
    setStudents([...students, data]);
  };

  return (
    <div className="st_container">
      <div className="st_form">
        <h1>Add New Student</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <InputBox label="Name" register={register} errors={errors} />
          <InputBox label="Email" register={register} errors={errors} />
          <InputBox label="Gender" register={register} errors={errors} />
          <InputBox label="Age" register={register} errors={errors} type="number" />
          <input className="st_form_submit" type="submit" value="Add" />
        </form>
      </div>

      {students?.map((s, i) => (
        <div key={i}>
          <p>{s.name}</p>
          <p>{s.email}</p>
          <p>{s.gender}</p>
          <p>{s.age}</p>
        </div>
      ))}
    </div>
  );
};

const InputBox = ({ label, register, errors, type = "text" }) => {
  const name = label.toLowerCase();
  return (
    <div>
      <label>{label}</label>
      <input {...register(name, { valueAsNumber: type === "number" })} type={type} />
      {errors[name] && <p className="st_input_error">{errors[name].message}</p>}
    </div>
  );
};

export default Students;

// pnpm add react-hook-form zod @hookform/resolvers

// "" -> NaN
// "12" -> 12
// "hello" -> NaN
