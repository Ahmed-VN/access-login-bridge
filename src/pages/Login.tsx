
import { useState } from "react";
import { Facebook, Mail, LogIn, Linkedin } from "lucide-react"; // Google removed
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";

const GoogleIcon = () => (
  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#EA4335] text-white font-bold text-[14px]">
    G
  </span>
);

const Login = () => {
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const navigate = useNavigate();

  // Handlers (simulate login/signup, then navigate to /home)
  const handleLoginFacebook = () => {
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      navigate("/home");
    }, 900);
  };

  const handleLoginGoogle = () => {
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      navigate("/home");
    }, 900);
  };

  const handleLoginLinkedIn = () => {
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      navigate("/home");
    }, 900);
  };

  const handleLoginEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      navigate("/home");
    }, 1200);
  };

  const handleSignupEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupLoading(true);
    setTimeout(() => {
      setSignupLoading(false);
      navigate("/home");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-r from-background to-[#f0f4fd]">
      {/* Left Panel */}
      <div className="w-1/2 hidden lg:flex items-center justify-center p-12 bg-gradient-to-b from-primary/90 to-primary/60 text-primary-foreground relative">
        <div className="text-left max-w-lg">
          <h2 className="text-3xl font-extrabold mb-4 tracking-tight drop-shadow">Welcome Back!</h2>
          <p className="text-lg opacity-75 mb-8">
            Experience secure, fast access to your account.<br />
            Sign in or create a new one to get started.
          </p>
          <span className="inline-flex items-center text-xs bg-card/70 px-4 py-2 rounded-lg shadow">
            <LogIn size={18} className="mr-2" /> Fast, simple and secure login
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
      </div>
      {/* Right Panel */}
      <div className="flex-grow flex lg:w-1/2 flex-col items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-muted p-8 space-y-8">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-8">
              <TabsTrigger value="login" className="text-lg font-medium">Login</TabsTrigger>
              <TabsTrigger value="signup" className="text-lg font-medium">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={handleLoginEmail} className="space-y-5 animate-fade-in">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition mb-2"
                  onClick={handleLoginFacebook}
                  disabled={loginLoading}
                >
                  <Facebook size={22} />
                  <span>Login with Facebook</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-red-500 text-red-600 hover:bg-red-50 transition mb-2"
                  onClick={handleLoginGoogle}
                  disabled={loginLoading}
                >
                  <GoogleIcon />
                  <span>Login with Google</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-blue-800 text-blue-800 hover:bg-blue-100 transition mb-2"
                  onClick={handleLoginLinkedIn}
                  disabled={loginLoading}
                >
                  <Linkedin size={22} />
                  <span>Login with LinkedIn</span>
                </Button>
                <div className="relative flex items-center justify-center py-2">
                  <div className="border-t w-full" />
                  <span className="absolute bg-white px-2 text-muted-foreground text-xs">or</span>
                </div>
                <Input
                  type="email"
                  placeholder="Email"
                  className="py-5"
                  autoComplete="email"
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  className="py-5"
                  autoComplete="current-password"
                  required
                />
                <Button
                  type="submit"
                  className="w-full py-6 flex items-center justify-center gap-2"
                  disabled={loginLoading}
                >
                  <Mail size={20} /> Login with Email
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="signup">
              <form onSubmit={handleSignupEmail} className="space-y-5 animate-fade-in">
                <Input
                  type="email"
                  placeholder="Email"
                  className="py-5"
                  autoComplete="email"
                  required
                />
                <Input
                  type="password"
                  placeholder="Password"
                  className="py-5"
                  minLength={6}
                  required
                  autoComplete="new-password"
                />
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  className="py-5"
                  minLength={6}
                  required
                  autoComplete="new-password"
                />
                <Button
                  type="submit"
                  className="w-full py-6 flex items-center justify-center gap-2"
                  disabled={signupLoading}
                >
                  <LogIn size={20} /> Sign Up with Email
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition"
                  onClick={handleLoginFacebook}
                  disabled={signupLoading}
                >
                  <Facebook size={22} /> Sign Up with Facebook
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-red-500 text-red-600 hover:bg-red-50 transition"
                  onClick={handleLoginGoogle}
                  disabled={signupLoading}
                >
                  <GoogleIcon />
                  Sign Up with Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full py-4 flex items-center justify-center gap-2 border-blue-800 text-blue-800 hover:bg-blue-100 transition"
                  onClick={handleLoginLinkedIn}
                  disabled={signupLoading}
                >
                  <Linkedin size={22} /> Sign Up with LinkedIn
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Your App Name. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
