import AuthForm from "../auth-form";

export const metadata = {
  title: "Create account | Aangan",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}