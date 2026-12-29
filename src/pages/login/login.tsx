import { useState } from "react";
import { z } from "zod";
import useLogin from "../../hooks/auth-hooks/useLogin";
import { cn } from "../../utils/cn";
import { Lock, Mail, User, Eye, EyeOff, Shield, Building } from "lucide-react";
import ERPLOGO from "/assets/logoSVG.svg";

const loginFormSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, {
        message: "Password must be at least 6 characters",
    }),
    role: z.enum(["admin", "employee"]),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export default function Login(): JSX.Element {
    const [user, setUser] = useState<LoginFormValues>({
        email: "",
        password: "",
        role: "admin",
    });
    type LoginFormErrors = {
        [K in keyof LoginFormValues]?: string;
    };

    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [showPassword, setShowPassword] = useState(false);
    const { mutate, isPending } = useLogin();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const result = loginFormSchema.safeParse(user);

        if (!result.success) {
            const fieldErrors: LoginFormErrors = {};
            result.error.issues.forEach((issue) => {
                fieldErrors[issue.path[0] as keyof LoginFormValues] = issue.message;
            });
            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        mutate(user);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-[#13476D]/5 to-[#13476D]/10">
            {/* Left Side - Company Branding */}
            <div className="relative hidden overflow-hidden lg:flex lg:w-2/5">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#13476D] via-[#0F3A5A] to-[#0B2D47]"></div>
                <div className="absolute inset-0 bg-black/10"></div>

                {/* Decorative Elements */}
                <div className="absolute left-0 top-0 h-full w-full">
                    <div className="absolute left-20 top-20 h-32 w-32 rounded-full bg-white/10 blur-xl"></div>
                    <div className="absolute bottom-20 right-20 h-40 w-40 rounded-full bg-white/5 blur-2xl"></div>
                    <div className="absolute left-10 top-1/2 h-24 w-24 rounded-full bg-white/10 blur-lg"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 m-auto flex flex-col items-center justify-center px-12 py-16 text-center text-white">
                    {/* Company Logo */}
                    <div className="mb-8">
                        {/* Option 1: Replace with your actual logo */}
                        <img
                            src={ERPLOGO}
                            alt="Company Logo"
                            className="m-auto mb-4 h-20 w-auto max-w-64 object-contain"
                        />

                        <h1 className="mb-2 text-4xl font-bold">Joint Executive Company</h1>
                        <p className="text-xl text-[#B8D4E3]">Enterprise Resource Planning</p>
                    </div>

                    {/* Value Proposition */}
                    <div className="max-w-md">
                        <h2 className="mb-4 text-2xl font-semibold">Streamline Your Business Operations</h2>
                        <p className="mb-8 leading-relaxed text-[#B8D4E3]">
                            Manage your entire business from one powerful platform. Access real-time insights, automate workflows, and drive growth
                            with our comprehensive ERP solution.
                        </p>

                        {/* Features */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Shield className="h-5 w-5 text-[#B8D4E3]" />
                                <span className="text-[#B8D4E3]">Enterprise-grade security</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Lock className="h-5 w-5 text-[#B8D4E3]" />
                                <span className="text-[#B8D4E3]">Role-based access control</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <User className="h-5 w-5 text-[#B8D4E3]" />
                                <span className="text-[#B8D4E3]">Multi-user collaboration</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="relative flex w-full items-center justify-center p-8 lg:w-3/5">
                {/* Background Pattern for Right Side */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#13476D]/5 via-[#0F3A5A]/10 to-[#0B2D47]/5"></div>

                {/* Decorative Elements for Right Side */}
                <div className="absolute left-0 top-0 h-full w-full">
                    <div className="absolute right-20 top-20 h-24 w-24 rounded-full bg-[#13476D]/10 blur-xl"></div>
                    <div className="absolute bottom-32 left-20 h-32 w-32 rounded-full bg-[#13476D]/5 blur-2xl"></div>
                    <div className="absolute right-10 top-1/2 h-20 w-20 rounded-full bg-[#13476D]/10 blur-lg"></div>
                </div>

                <div className="relative z-10 w-full max-w-md">
                    {/* Mobile Logo (visible only on small screens) */}
                    <div className="mb-8 text-center lg:hidden">
                        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#13476D]/30 bg-[#13476D]/20 shadow-lg backdrop-blur-sm">
                            <Building className="h-8 w-8 text-[#13476D]" />
                        </div>
                        <h1 className="mb-1 text-2xl font-bold text-[#13476D]">Joint Executive Company</h1>
                        <p className="text-sm text-[#13476D]/70">Enterprise Resource Planning</p>
                    </div>

                    {/* Form Header */}
                    <div className="mb-8 text-center">
                        <h2 className="mb-2 text-3xl font-bold text-[#13476D]">Welcome Back</h2>
                        <p className="text-[#13476D]/70">Sign in to your account to continue</p>
                    </div>

                    {/* Login Form */}
                    <div className="rounded-3xl border border-[#13476D]/20 bg-white/60 p-8 shadow-2xl backdrop-blur-sm">
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-[#13476D]">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-[#13476D]/60" />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        className={`w-full rounded-xl border bg-white/70 py-3 pl-10 pr-4 text-[#13476D] outline-none backdrop-blur-sm transition-all placeholder:text-[#13476D]/40 focus:border-transparent focus:ring-2 focus:ring-[#13476D] ${
                                            errors.email ? "border-red-300 bg-red-50/70" : "border-[#13476D]/30 hover:border-[#13476D]/50"
                                        }`}
                                        value={user.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="flex items-center gap-1 text-sm text-red-600">
                                        <span className="h-4 w-4 text-red-500">⚠</span>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-[#13476D]">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-[#13476D]/60" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        className={`w-full rounded-xl border bg-white/70 py-3 pl-10 pr-12 text-[#13476D] outline-none backdrop-blur-sm transition-all placeholder:text-[#13476D]/40 focus:border-transparent focus:ring-2 focus:ring-[#13476D] ${
                                            errors.password ? "border-red-300 bg-red-50/70" : "border-[#13476D]/30 hover:border-[#13476D]/50"
                                        }`}
                                        value={user.password}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 transform text-[#13476D]/60 transition-colors hover:text-[#13476D]"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="flex items-center gap-1 text-sm text-red-600">
                                        <span className="h-4 w-4 text-red-500">⚠</span>
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Role Selection */}
                            <div className="space-y-3">
                                <label className="block text-sm font-semibold text-[#13476D]">Select Role</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { label: "Administrator", value: "admin", icon: <User className="h-4 w-4" /> },
                                        { label: "Employee", value: "employee", icon: <User className="h-4 w-4" /> },
                                    ].map((option) => (
                                        <label
                                            key={option.value}
                                            className={cn(
                                                "relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium backdrop-blur-sm transition-all",
                                                user.role === option.value
                                                    ? "border-[#13476D] bg-[#13476D]/20 text-[#13476D]"
                                                    : "border-[#13476D]/30 bg-white/70 text-[#13476D]/80 hover:border-[#13476D]/50 hover:bg-white/80",
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="role"
                                                value={option.value}
                                                checked={user.role === option.value}
                                                onChange={handleChange}
                                                className="sr-only"
                                            />
                                            {option.icon}
                                            {option.label}
                                            {user.role === option.value && (
                                                <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#13476D]"></div>
                                            )}
                                        </label>
                                    ))}
                                </div>
                                {errors.role && (
                                    <p className="flex items-center gap-1 text-sm text-red-600">
                                        <span className="h-4 w-4 text-red-500">⚠</span>
                                        {errors.role}
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isPending}
                                className={`w-full transform rounded-xl bg-gradient-to-r from-[#13476D] to-[#0F3A5A] px-6 py-3 font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:from-[#0F3A5A] hover:to-[#0B2D47] hover:shadow-xl active:scale-[0.98] ${
                                    isPending ? "cursor-not-allowed opacity-75" : ""
                                }`}
                            >
                                {isPending ? (
                                    <div className="flex items-center justify-center gap-2">
                                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                        Signing in...
                                    </div>
                                ) : (
                                    "Sign In"
                                )}
                            </button>
                        </form>

                        {/* Footer */}
                        {/* <div className="mt-6 text-center">
                            <p className="text-sm text-[#13476D]/70">
                                Forgot your password?{" "}
                                <button className="font-medium text-[#13476D] hover:text-[#0F3A5A] hover:underline">Reset it here</button>
                            </p>
                        </div> */}
                    </div>

                    {/* Bottom Text */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-[#13476D]/60">© 2025 Joint Executive Company. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
