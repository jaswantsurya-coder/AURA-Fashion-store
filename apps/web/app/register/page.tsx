import AuthForm from "../../components/AuthForm";

export default function RegisterPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Create Account</h1>
      <AuthForm type="register" />
    </div>
  );
}
