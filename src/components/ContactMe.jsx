import React from "react";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import img from "../assets/contact.png";
import { toast } from "react-toastify";
import Footer from "./Footer";
const ContactMe = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_igwcn61", // Dashboard থেকে নিন
        "template_81di8wb", // Template ID
        form.current,
        "cr8SA9QmXp5tCo6Ms", // Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          toast.success("Email sent successfully!"); // ✅ success toast
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          toast.error("Failed to send email. Try again.");
        },
      );
  };
  return (
    <div>
      {" "}
      <div>
        <div className="  p-5 pb-10 md:pb-20 border-t-2">
          <h2 className="text-5xl font-bold mb-5 text-center pt-10">
            Contact Me
          </h2>
          <div className="md:flex md:items-center md:justify-between">
            <div className="w-full md:w-1/2">
              <img src={img} className="w-96 mx-auto" alt="" />
            </div>
            <div className="md:w-1/2 w-full ">
              <form
                ref={form}
                onSubmit={sendEmail}
                className="flex flex-col gap-2 w-full mx-auto md:mt-10 p-5"
              >
                <label className="text-xl font-extrabold" for="name">
                  Name*:
                </label>
                <input
                  id="name"
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  className="border p-2 rounded bg-white"
                  required
                />
                <label className="text-xl font-extrabold" for="email">
                  Email*:
                </label>
                <input
                  id="email"
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  className="border p-2 rounded bg-white"
                  required
                />
                <label className="text-xl font-extrabold" for="msg">
                  Message*:
                </label>
                <textarea
                  id="msg"
                  name="message"
                  placeholder="Your Message"
                  className="border p-2 rounded bg-white"
                  required
                />

                <input
                  className="bg-blue-500 text-white p-2 rounded w-40 text-xl"
                  type="submit"
                  value="Send Message"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMe;
