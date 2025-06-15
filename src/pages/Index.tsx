
// Landing page with a login button
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold mb-4">Welcome to Your App</h1>
        <p className="text-xl text-muted-foreground">Start building your amazing project here!</p>
        <Link to="/login">
          <Button size="lg" className="mt-8 px-8 py-5 text-lg font-semibold flex items-center gap-2">
            <LogIn size={22} /> Login / Sign Up
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Index;
