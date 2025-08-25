import AuthLayout from "../../components/auth/AuthLayout";
import LoginForm from "../../components/auth/LoginForm";

const LoginPage = () => {
  return (
    <AuthLayout 
      title="Welcome back"
      subtitle="Log in to your account to continue"
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
