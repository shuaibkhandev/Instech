"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export default function HomePage() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-sm">
        {showRegister ? (
          <RegisterForm onSuccess={() => setShowRegister(false)} />
        ) : (
          <LoginForm />
        )}

        <p className="mt-4 text-center text-gray-600">
          {showRegister ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setShowRegister(false)}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setShowRegister(true)}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Register
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
