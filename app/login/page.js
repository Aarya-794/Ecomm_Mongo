import AuthForm from "../auth-form";

export const metadata = {
  title: "Sign in | Aangan",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}