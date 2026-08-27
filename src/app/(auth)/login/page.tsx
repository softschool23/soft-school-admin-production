"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, BarChart3, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import Button from "@/src/components/forms/button";
import { Checkbox } from "@/src/components/forms/Checkbox";
import { Input } from "@/src/components/forms/Input";
import Logo from "@/src/components/shared/Logo";

const loginSchema = z.object({
  email: z.string().email("Enter a valid work email"),
  password: z.string().min(6, "Password must contain at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@softschool.com", password: "password" },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success("Welcome back to Soft School");
    router.push("/dashboard");
  };

  return (
    <main className="grid min-h-screen bg-card lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#0c1727] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-36 -top-36 h-96 w-96 rounded-full bg-primary-500/25 blur-3xl" />
        <div className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="relative rounded-xl bg-white px-4 py-3 self-start"><Logo size="lg" priority /></div>
        <div className="relative max-w-xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-primary-200">One platform. Every school.</p>
          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight xl:text-6xl">Lead your entire school network with clarity.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">A single operational view for management, subscriptions, client health, and growth across K-12 schools and colleges.</p>
          <div className="mt-10 grid max-w-lg grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"><Building2 className="h-6 w-6 text-primary-200" /><p className="mt-7 text-2xl font-bold">All clients</p><p className="mt-1 text-sm text-slate-400">One unified view</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"><BarChart3 className="h-6 w-6 text-blue-300" /><p className="mt-7 text-2xl font-bold">Live insight</p><p className="mt-1 text-sm text-slate-400">Make faster decisions</p></div>
          </div>
        </div>
        <p className="relative text-sm text-slate-500">© 2026 Soft School. Built for education at scale.</p>
      </section>

      <section className="flex items-center justify-center bg-background px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden"><Logo size="lg" priority /></div>
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 dark:bg-primary-700 dark:text-primary-100"><ShieldCheck className="h-6 w-6" /></div>
          <p className="text-sm font-bold text-primary-600">SUPER ADMIN ACCESS</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Welcome back</h2>
          <p className="mt-3 text-muted-foreground">Sign in with your management account to continue.</p>
          <form className="mt-9" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Input label="Email address" type="email" placeholder="you@softschool.com" autoComplete="email" error={errors.email?.message} {...register("email")} />
            <Input label="Password" type="password" placeholder="Enter your password" autoComplete="current-password" showPasswordToggle error={errors.password?.message} {...register("password")} />
            <div className="mb-6 mt-1 flex items-start justify-between gap-3 text-sm"><Checkbox id="remember-me" label="Remember me" className="h-4 w-4 md:h-4 md:w-4" /><span className="pt-0.5 font-semibold text-primary-600">Contact an administrator</span></div>
            <Button type="submit" loading={isSubmitting} className="w-full gap-2">Sign in to portal<ArrowRight className="h-4 w-4" /></Button>
          </form>
          <div className="mt-7 flex items-start gap-2 rounded-xl border bg-card p-4 text-xs leading-5 text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><span>This prototype uses dummy data. Any valid email and password with at least 6 characters will sign in.</span></div>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
