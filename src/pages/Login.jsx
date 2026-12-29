import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Asterisk, UserRound, ArrowRight } from "lucide-react";
import { toast } from "sonner";

import { useAuth } from "../context/AuthContext";


function Login() {
  const [name, setName] = useState("");

  const { login, isLoggedIn } = useAuth();


  // Form Submit

  const handleSubmit = (e) => {
    e.preventDefault();

    const userName = name.trim();

    if (!userName) {
      toast.error("Please enter your name");
      return;
    }

    login(userName);

    toast.success(`Welcome, ${userName}!`);
  };


  // Redirect Logged-in User

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }


  return (
    <div
      className="fixed inset-0 z-50 flex items-center
                 justify-center bg-slate-950/40
                 backdrop-blur-md px-5"
    >

      {/* Welcome Popup */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.4,
        }}
        className="w-full max-w-md bg-white
                   dark:bg-dark-card rounded-3xl
                   shadow-2xl p-7 sm:p-10"
      >

        {/* Bloom Logo */}

        <div className="flex items-center justify-center gap-2 mb-8">

          <Asterisk
            size={44}
            strokeWidth={3}
            className="text-primary"
          />

          <h1 className="text-4xl font-extrabold tracking-tight">
            bloom
          </h1>

        </div>


        {/* Heading */}

        <div className="text-center mb-8">

          <h2 className="font-heading text-3xl sm:text-4xl font-bold">
            Welcome to Bloom
          </h2>

          <p className="text-paragraph dark:text-gray-400 mt-3 text-sm">
            Small habits. Better days. A better you.
          </p>

        </div>


        {/* Form */}

        <form onSubmit={handleSubmit}>

          <label
            htmlFor="name"
            className="block mb-2 text-sm font-semibold"
          >
            Your Name
          </label>

          <div className="relative">

            <UserRound
              size={20}
              className="absolute left-4 top-1/2
                         -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field pl-12"
              autoComplete="name"
              maxLength={40}
              autoFocus
            />

          </div>


          {/* Continue Button */}

          <button
            type="submit"
            className="primary-btn w-full mt-5"
          >

            Continue

            <ArrowRight size={20} />

          </button>

        </form>

      </motion.div>

    </div>
  );
}


export default Login;