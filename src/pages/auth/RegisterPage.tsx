import AuthLayout from "../../components/auth/AuthLayout";
import RegisterForm from "../../components/auth/RegisterForm";

const RegisterPage = () => {
  return (
    <AuthLayout 
      title="Create your account"
      subtitle="Start creating engaging sports contests for your organization"
    >
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;
