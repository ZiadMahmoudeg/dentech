import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminView } from "@/components/admin-view";
import { getSessionUser } from "@/lib/auth";
import {
  listAllApplications,
  listAllTrainingLogs,
  listAllUsers,
  listOpportunities,
} from "@/lib/entities";

export const metadata: Metadata = {
  title: "Platform Admin",
};

export const instant = false;

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  const [users, opportunities, applications, logs] = await Promise.all([
    listAllUsers(),
    listOpportunities(),
    listAllApplications(),
    listAllTrainingLogs(),
  ]);

  return (
    <AdminView
      currentUserId={user.id}
      users={users}
      opportunities={opportunities}
      applications={applications}
      logs={logs}
    />
  );
}
