import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DashboardView } from "@/components/dashboard-view";
import { getSessionUser } from "@/lib/auth";
import {
  listAllApplications,
  listAllTrainingLogs,
  listOpportunities,
  listUserApplications,
  listUserTrainingLogs,
} from "@/lib/entities";

export const metadata: Metadata = {
  title: "Dashboard",
};

// Reads the session cookie and SQLite data, so this route renders per request.
export const instant = false;

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role === "admin") {
    redirect("/admin");
  }

  const [
    applications,
    managedApplications,
    opportunities,
    logs,
    managedLogs,
  ] = await Promise.all([
    listUserApplications(user.id),
    user.role === "provider" ? listAllApplications() : Promise.resolve([]),
    user.role === "provider" ? listOpportunities() : Promise.resolve([]),
    listUserTrainingLogs(user.id),
    user.role === "provider" ? listAllTrainingLogs() : Promise.resolve([]),
  ]);

  return (
    <DashboardView
      firstName={user.name.split(" ")[0]}
      role={user.role}
      applications={applications}
      managedApplications={managedApplications}
      opportunities={opportunities}
      logs={logs}
      managedLogs={managedLogs}
    />
  );
}
