import { useState } from "react";
import "../styles/students.scss";

const Students = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;

    setForm({ ...form, [name]: e.target.value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) {
      setErrors((prev) => ({ ...prev, name: "Name is required!" }));
    }

    if (!form.email) {
      setErrors((prev) => ({ ...prev, email: "Email is required!" }));
    }

    if (!form.gender) {
      setErrors((prev) => ({ ...prev, gender: "Gender is required!" }));
    }

    if (form.name && form.email && form.gender) {
      console.log(form);
    }
  };

  return (
    <div className="st_container">
      <div className="st_form">
        <h1>Add New Student</h1>

        <form onSubmit={handleSubmit}>
          <InputBox label="Name" form={form} handleChange={handleChange} errors={errors} placeholder="Enter your name" />
          <InputBox label="Email" form={form} handleChange={handleChange} errors={errors} placeholder="Enter your email" />
          <InputBox label="Gender" form={form} handleChange={handleChange} errors={errors} placeholder="Enter your gender" />

          <input className="st_form_submit" type="submit" value="Add" />
        </form>
      </div>
    </div>
  );
};

const InputBox = ({ label, form, handleChange, errors, placeholder }) => {
  const name = label.toLowerCase().replaceAll(" ", "_");

  return (
    <div className="input_box">
      <span>{label}:</span>
      <input type="text" name={name} value={form[name]} onChange={handleChange} placeholder={placeholder} />
      {errors[name] && <p className="st_input_error">{errors[name]}</p>}
    </div>
  );
};

export default Students;
