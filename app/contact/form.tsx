"use client";

import React, { useState } from "react";
import { toast } from "react-hot-toast";

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let formIsValid = true;
    const newErrors = { firstName: "", lastName: "", email: "", phone: "", message: "" };

    // First Name validation
    if (!formData.firstName.trim()) {
      formIsValid = false;
      newErrors.firstName = "First name is required.";
    }

    // Last Name validation
    if (!formData.lastName.trim()) {
      formIsValid = false;
      newErrors.lastName = "Last name is required.";
    }

    // Email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!formData.email.trim()) {
      formIsValid = false;
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      formIsValid = false;
      newErrors.email = "Please enter a valid email.";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      formIsValid = false;
      newErrors.phone = "Phone number is required.";
    } else if (formData.phone.length < 6) {
      formIsValid = false;
      newErrors.phone = "Phone number must be at least 6 digits.";
    }

    // Message validation
    if (!formData.message.trim()) {
      formIsValid = false;
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);
    return formIsValid;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateForm()) {
      toast.success("Message sent successfully");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
     
      toast.error("All fields are required :(");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="mb-4 flex flex-col sm:flex-row justify-between">
        <div className="sm:w-1/2 mr-2">
          <label htmlFor="firstName" className="block  font-medium text-primary">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter your first name"
            className="mt-1 p-2 block w-full  rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <p className="text-red-500 text-xs italic">{errors.firstName}</p>
        </div>
        <div className="sm:w-1/2 ml-2">
          <label htmlFor="lastName" className="block font-medium text-primary">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter your last name"
            className="mt-1 p-2 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          <p className="text-red-500 text-xs italic">{errors.lastName}</p>
        </div>
      </div>
      <div className="mb-4 w-full">
        <label htmlFor="email" className="block font-medium text-primary">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          className="mt-1 p-2 block w-full  rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <p className="text-red-500 text-xs italic">{errors.email}</p>
      </div>
      <div className="mb-4">
        <label htmlFor="phone" className="block font-medium text-primary">
          Phone
        </label>
        <input
          type="number"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          className="mt-1 p-2 block w-full  rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <p className="text-red-500 text-xs italic">{errors.phone}</p>
      </div>
      <div className="mb-4">
        <label htmlFor="message" className="block font-medium text-primary">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          placeholder="Enter your message..."
          className="mt-1 p-2 block w-full  rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <p className="text-red-500 text-xs italic">{errors.message}</p>
      </div>
      <button
        type="submit"
        className="bg-black text-white p-3 h-12  rounded-md w-full text-sm border border-black transition-all hover:bg-white hover:text-black"
      >
        Send Message
      </button>
    </form>
  );
};

export default Form;
