"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Send, ShieldCheck, UserPlus, UsersRound } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import Button from "@/src/components/forms/button";
import { Input } from "@/src/components/forms/Input";
import { Select } from "@/src/components/forms/Select";
import StatusBadge from "@/src/components/ui/StatusBadge";
import dayjs from "@/src/lib/dayjs";

const inviteSchema = z.object({
  fullName: z.string().min(3, "Enter the user's full name"),
  email: z.string().email("Enter a valid work email"),
  role: z.enum(["Board member", "Management", "Finance", "Support"]),
});

type InviteFormData = z.infer<typeof inviteSchema>;

interface Invitation {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  sentAt: string;
}

const roleOptions = [
  { value: "Board member", label: "Board member" },
  { value: "Management", label: "Management" },
  { value: "Finance", label: "Finance" },
  { value: "Support", label: "Support" },
];

const InviteUsers = () => {
  // Start empty — invitation API not yet implemented on the backend.
  // When the invitation endpoint ships, replace this with a useQuery hook.
  const [recentInvites, setRecentInvites] = useState<Invitation[]>([]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InviteFormData>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { fullName: "", email: "", role: "Management" },
  });

  const onSubmit = async (data: InviteFormData) => {
    // TODO: replace with real API call once POST /invitations is available
    await new Promise((resolve) => setTimeout(resolve, 350));
    setRecentInvites((current) => [
      {
        id: `invite-${current.length + 1}`,
        name: data.fullName,
        email: data.email,
        role: data.role,
        status: "Pending",
        sentAt: dayjs().format("YYYY-MM-DD"),
      },
      ...current,
    ]);
    toast.success(`Invitation sent to ${data.email}`);
    reset({ fullName: "", email: "", role: "Management" });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      {/* Invite form */}
      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">
          <UserPlus className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-xl font-bold text-foreground">Invite a portal user</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Give a board or management team member secure access to the Super Admin portal.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-5" noValidate>
          <Input
            label="Full name"
            placeholder="e.g. Ada Nwosu"
            error={errors.fullName?.message}
            {...register("fullName")}
          />
          <Input
            label="Email address"
            type="email"
            placeholder="ada@softschool.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <Select
                label="Assign role"
                options={roleOptions}
                value={roleOptions.find((o) => o.value === field.value)}
                onChange={(o) => field.onChange(o?.value)}
                error={errors.role?.message}
              />
            )}
          />
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
            <div className="flex gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Role permissions will be enforced when the invitation API and access-control
                endpoints are connected.
              </span>
            </div>
          </div>
          <Button type="submit" loading={isSubmitting} className="w-full gap-2">
            <Send className="h-4 w-4" />
            Send invitation
          </Button>
        </form>
      </section>

      {/* Invitations list */}
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="border-b p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
              <UsersRound className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Recent invitations</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Track access invitations and assigned roles
              </p>
            </div>
          </div>
        </div>

        {recentInvites.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-muted-foreground">
            No invitations sent yet. Use the form to invite a team member.
          </div>
        ) : (
          <div className="divide-y">
            {recentInvites.map((invite) => (
              <div
                key={invite.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-sm font-bold text-foreground">
                  {invite.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">{invite.name}</p>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    {invite.email}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-xs font-bold text-foreground">{invite.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Sent {dayjs(invite.sentAt).format("MMM D, YYYY")}
                  </p>
                </div>
                <div>
                  <StatusBadge status={invite.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default InviteUsers;
