import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Mail, Lock, User, Eye, EyeOff } from "lucide-react";

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"citizen" | "admin">("citizen");

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Navbar */}
      <nav className="border-b bg-background">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">CivicTrack</span>
          </Link>
        </div>
      </nav>

      {/* Center */}
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        {/* Perspective wrapper */}
        <div className="[perspective:1200px]">
          {/* Flip card */}
          <div
            className={`relative h-[620px] w-[420px] transition-transform duration-700
            [transform-style:preserve-3d]
            ${!isLogin ? "[transform:rotateY(180deg)]" : ""}`}
          >
            {/* ================= SIGN IN ================= */}
            <div className="absolute inset-0 rounded-2xl border bg-card p-8 shadow-lg
              [backface-visibility:hidden]">
              <h2 className="mb-6 text-center text-2xl font-bold">
                Welcome Back
              </h2>

              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  localStorage.setItem("token", "dummy-token");
                  navigate("/", { replace: true });
                }}
              >
                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input className="pl-10" placeholder="Email" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      className="pl-10 pr-10"
                      placeholder="Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Sign In
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Don’t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-primary font-medium hover:underline"
                  >
                    Sign Up
                  </button>
                </p>
              </form>
            </div>

            {/* ================= SIGN UP ================= */}
            <div
              className="absolute inset-0 rounded-2xl border bg-card p-8 shadow-lg
              [backface-visibility:hidden]
              [transform:rotateY(180deg)]"
            >
              <h2 className="mb-6 text-center text-2xl font-bold">
                Create Account
              </h2>

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  localStorage.setItem("token", "dummy-token");
                  navigate("/", { replace: true });
                }}
              >
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Full Name" />
                </div>

                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input placeholder="Email" />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant={role === "citizen" ? "default" : "outline"}
                    onClick={() => setRole("citizen")}
                  >
                    Citizen
                  </Button>
                  <Button
                    type="button"
                    variant={role === "admin" ? "default" : "outline"}
                    onClick={() => setRole("admin")}
                  >
                    Admin
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" />
                </div>

                <Button type="submit" className="w-full">
                  Create Account
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="text-primary font-medium hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
