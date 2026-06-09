import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Search,
  Download,
  Filter,
  Calendar,
  Mail,
  Phone,
  MapPin,
  User,
  Briefcase,
  DollarSign,
  ChevronDown,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { getEnquiries, updateEnquiryStatus } from "@/lib/enquiries.functions";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Maado Motions" },
      { name: "description", content: "Lead tracking dashboard for Maado Motions enquiries." },
    ],
  }),
  component: AdminPage,
});

type EnquiryStatus = "new" | "contacted" | "in_progress" | "completed" | "cancelled";

const statusLabels: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

const statusColors: Record<EnquiryStatus, string> = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  contacted: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  in_progress: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  completed: "bg-green-500/20 text-green-400 border-green-500/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};

function AdminPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | "all">("all");
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);

  const fetchEnquiries = useServerFn(getEnquiries);
  const updateStatus = useServerFn(updateEnquiryStatus);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["enquiries"],
    queryFn: () => fetchEnquiries(),
  });

  const enquiries = data?.enquiries ?? [];

  const filtered = enquiries.filter((e: any) => {
    const matchesSearch =
      search === "" ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.service_type.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateStatus({ data: { id, status } });
    refetch();
    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry({ ...selectedEnquiry, status });
    }
  };

  const exportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Service",
      "Date",
      "Budget",
      "Location",
      "Status",
      "Created",
    ];
    const rows = filtered.map((e: any) => [
      e.name,
      e.email,
      e.phone || "",
      e.service_type,
      e.preferred_date || "",
      e.budget_range || "",
      e.location || "",
      statusLabels[e.status as EnquiryStatus],
      new Date(e.created_at).toLocaleDateString(),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maado-enquiries-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stats = {
    total: enquiries.length,
    new: enquiries.filter((e: any) => e.status === "new").length,
    contacted: enquiries.filter((e: any) => e.status === "contacted").length,
    inProgress: enquiries.filter((e: any) => e.status === "in_progress").length,
    completed: enquiries.filter((e: any) => e.status === "completed").length,
  };

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/"
              className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Site
            </Link>
            <h1 className="font-serif text-3xl text-foreground">
              Lead Dashboard
            </h1>
          </div>
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[
            { label: "Total Enquiries", value: stats.total, color: "text-foreground" },
            { label: "New", value: stats.new, color: "text-blue-400" },
            { label: "Contacted", value: stats.contacted, color: "text-yellow-400" },
            { label: "In Progress", value: stats.inProgress, color: "text-purple-400" },
            { label: "Completed", value: stats.completed, color: "text-green-400" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-border bg-card p-4"
            >
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className={`mt-1 text-2xl font-semibold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or service..."
              className="w-full rounded-md border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-gold"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as EnquiryStatus | "all")
              }
              className="rounded-md border border-input bg-background py-2.5 pl-10 pr-8 text-sm text-foreground outline-none transition-colors focus:border-gold"
            >
              <option value="all">All Statuses</option>
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Enquiries Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-lg border border-border bg-card py-16 text-center">
            <p className="text-muted-foreground">No enquiries found.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-border">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-card">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Client
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Service
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((enquiry: any) => (
                    <tr
                      key={enquiry.id}
                      className="cursor-pointer bg-background transition-colors hover:bg-secondary/50"
                      onClick={() => setSelectedEnquiry(enquiry)}
                    >
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-foreground">
                            {enquiry.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {enquiry.email}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {enquiry.service_type}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {enquiry.preferred_date
                          ? new Date(enquiry.preferred_date).toLocaleDateString()
                          : "Flexible"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            statusColors[enquiry.status as EnquiryStatus]
                          }`}
                        >
                          {statusLabels[enquiry.status as EnquiryStatus]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={enquiry.status}
                          onChange={(e) =>
                            handleStatusChange(
                              enquiry.id,
                              e.target.value as EnquiryStatus
                            )
                          }
                          onClick={(e) => e.stopPropagation()}
                          className="rounded border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-gold"
                        >
                          {Object.entries(statusLabels).map(([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-card p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-xl text-card-foreground">
                Enquiry Details
              </h2>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-gold" />
                <div>
                  <p className="font-medium text-foreground">
                    {selectedEnquiry.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedEnquiry.email}
                  </p>
                </div>
              </div>
              {selectedEnquiry.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-gold" />
                  <p className="text-sm text-foreground">
                    {selectedEnquiry.phone}
                  </p>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 text-gold" />
                <p className="text-sm text-foreground">
                  {selectedEnquiry.service_type}
                </p>
              </div>
              {selectedEnquiry.preferred_date && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-gold" />
                  <p className="text-sm text-foreground">
                    {new Date(
                      selectedEnquiry.preferred_date
                    ).toLocaleDateString()}
                  </p>
                </div>
              )}
              {selectedEnquiry.budget_range && (
                <div className="flex items-center gap-3">
                  <DollarSign className="h-4 w-4 text-gold" />
                  <p className="text-sm text-foreground">
                    {selectedEnquiry.budget_range}
                  </p>
                </div>
              )}
              {selectedEnquiry.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gold" />
                  <p className="text-sm text-foreground">
                    {selectedEnquiry.location}
                  </p>
                </div>
              )}
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  Status:
                </span>
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                    statusColors[selectedEnquiry.status as EnquiryStatus]
                  }`}
                >
                  {statusLabels[selectedEnquiry.status as EnquiryStatus]}
                </span>
              </div>
              {selectedEnquiry.notes && (
                <div className="rounded-lg border border-border bg-background p-3">
                  <p className="mb-1 text-xs font-medium text-muted-foreground">
                    Notes
                  </p>
                  <p className="text-sm text-foreground">
                    {selectedEnquiry.notes}
                  </p>
                </div>
              )}
              {selectedEnquiry.inspiration_urls?.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    Inspiration Links
                  </p>
                  <div className="space-y-1">
                    {selectedEnquiry.inspiration_urls.map(
                      (url: string, i: number) => (
                        <a
                          key={i}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block truncate text-xs text-gold hover:underline"
                        >
                          {url}
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}
              <div className="flex gap-2">
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="flex-1 rounded-md border border-border py-2 text-center text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  Reply via Email
                </a>
                <a
                  href={`https://wa.me/${selectedEnquiry.phone?.replace(/\D/g, "") || ""}?text=Hi%20${encodeURIComponent(selectedEnquiry.name)}%2C%20thank%20you%20for%20your%20enquiry%20with%20Maado%20Motions.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-md border border-border py-2 text-center text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </main>
  );
}
