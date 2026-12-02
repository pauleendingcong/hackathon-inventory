import LoginForm from "@/src/components/Login/LoginForm";

export default function Page() {
  return (
    <div className="h-full w-[100%]! grid grid-cols-2 m-auto!">
      {/* first column */}
      <div className="w-full h-full flex flex-col justify-center gap-2">
        <img 
          src="/login-bg.jpg" 
          alt="Login Background" 
          className="h-full object-cover"
        />
      </div>

      {/* second column */}
      <div className="w-full h-full flex items-center">
        <LoginForm />
      </div>
    </div>
  );
}