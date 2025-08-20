import React from "react";
import "../App.css";
import "../assets/style.css";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";

export const BookingForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      mobile: "",
    },
  });

  const onSubmit = (data) => {
    navigate("/confirmation", { state: { ...data, movieId: id } });
  };

  return (
    <div className="booking-form">
      <h2 style={{ textAlign: "center" }}>Book Your Seat</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-div">
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter your Name"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p style={{ color: "red", marginLeft:'85px' }}>{errors.name.message}</p>}
        </div>

        <div className="input-div">
          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter your Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && (
            <p style={{ color: "red", marginLeft:'85px' }}>{errors.email.message}</p>
          )}
        </div>

        <div className="input-div">
          <label>Mobile:</label>
          <input
            type="tel"
            placeholder="Enter your Mobile Number"
            {...register("mobile", {
              required: "Mobile number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Mobile number must be 10 digits",
              },
            })}
          />
          {errors.mobile && (
            <p style={{ color: "red", marginLeft:'85px' }}>{errors.mobile.message}</p>
          )}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
