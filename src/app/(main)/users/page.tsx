import InviteUsers from "@/src/components/admin/InviteUsers";

const UsersPage = () => (
  <div className="space-y-7">
    <div><p className="text-sm font-semibold text-primary-600">ACCESS MANAGEMENT</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Invite users</h1><p className="mt-2 text-sm text-muted-foreground sm:text-base">Invite board and management users and assign their portal roles.</p></div>
    <InviteUsers />
  </div>
);

export default UsersPage;
