import React, { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";

interface LoginFormProps {
  onSubmit?: (data: { email: string; password: string }) => void;
  onForgotPassword?: () => void;
  onGoogleLogin?: () => void;
  onFacebookLogin?: () => void;
  onSignUp?: () => void;
}

export const Login: React.FC<LoginFormProps> = ({
  onSubmit,
  onForgotPassword,
  // onGoogleLogin,
//   onFacebookLogin,
  onSignUp,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit?.({ email, password });
  };
  const googleLogin = useGoogleLogin({
    flow:"auth-code",
    onSuccess: async ({code})=>{
      // axios backend api
      console.log(code)
    },
    onError: ()=> console.error('login failed')
  }
  )

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-12">
      <div className="w-full max-w-95">
        <h1 className="mb-7 text-[28px] font-bold tracking-tight text-[#111827]">
          Log In
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-4 text-[#9CA3AF]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              autoComplete="email"
              className="h-13 w-full rounded-xl border border-[#E5E7EB] bg-white pl-12 pr-4 text-[15px] text-[#111827] placeholder-[#9CA3AF] outline-none transition focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>

          {/* Password input */}
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-4 text-[#9CA3AF]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="7.5" cy="15.5" r="5.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
              </svg>
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              autoComplete="current-password"
              className="h-13 w-full rounded-xl border border-[#E5E7EB] bg-white pl-12 pr-4 text-[15px] text-[#111827] placeholder-[#9CA3AF] outline-none transition focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15"
            />
          </div>

          {/* Primary Log In button */}
          <button
            type="submit"
            className="mt-2 h-13 w-full rounded-xl bg-[#0066FF] text-[15px] font-semibold text-white transition hover:bg-[#0055D4] active:scale-[0.99]"
          >
            Log In
          </button>
        </form>

        {/* Forgot password */}
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-[14px] font-semibold text-[#0066FF] hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#F3F4F6]" />
          <span className="text-[13px] font-medium text-[#9CA3AF]">or</span>
          <div className="h-px flex-1 bg-[#F3F4F6]" />
        </div>

        {/* Social buttons */}
        <div className="grid grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={googleLogin}
            className="flex h-12.5 items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[14px] font-semibold text-[#111827] transition hover:bg-[#F9FAFB] active:scale-[0.99]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.62H1.26A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.26 5.38l4.02-3.1z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
              />
            </svg>
            <span>Google</span>
          </button>

          {/* <button
            type="button"
            onClick={onFacebookLogin}
            className="flex h-12.5 items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white text-[14px] font-semibold text-[#111827] transition hover:bg-[#F9FAFB] active:scale-[0.99]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#1877F2"
                d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.47h-2.796v8.385C19.612 22.954 24 17.99 24 12z"
              />
            </svg>
            <span>Facebook</span>
          </button> */}
        </div>

        {/* Sign up footer */}
        <p className="mt-9 text-center text-[14px] text-[#9CA3AF]">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={onSignUp}
            className="font-semibold text-[#0066FF] hover:underline"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;