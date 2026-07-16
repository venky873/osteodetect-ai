import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  AlertCircle,
  Calendar,
  ChevronDown,
  Eye,
  Loader2,
  Search,
  Stethoscope,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Page } from "../App";
import ClassificationBadge from "../components/ClassificationBadge";
import RiskGauge from "../components/RiskGauge";
import {
  useDeleteRecord,
  useGetPatientRecords,
  useGetStats,
} from "../hooks/useQueries";
import type { PatientRecord } from "../types";

interface DoctorDashboardProps {
  onNavigate: (page: Page) => void;
}

type FilterClassification = "all" | "Normal" | "Osteopenia" | "Osteoporosis";

export default function DoctorDashboard({ onNavigate }: DoctorDashboardProps) {
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState<FilterClassification>("all");
  const [selectedRecord, setSelectedRecord] = useState<PatientRecord | null>(
    null,
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  const {
    data: records,
    isLoading: recordsLoading,
    error: recordsError,
  } = useGetPatientRecords();
  const { data: stats, isLoading: statsLoading } = useGetStats();
  const deleteMutation = useDeleteRecord();

  const filteredRecords = (records ?? []).filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filterClass === "all" ||
      r.classification.toLowerCase() === filterClass.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Record deleted successfully");
      setDeleteConfirmId(null);
      if (selectedRecord?.id === id) setSelectedRecord(null);
    } catch {
      toast.error("Failed to delete record");
    }
  };

  const formatDate = (timestamp: bigint) => {
    return new Date(Number(timestamp) / 1_000_000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const statCards = [
    {
      label: "Total Patients",
      value: statsLoading ? null : Number(stats?.recordCount ?? 0),
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/8",
    },
    {
      label: "Avg Risk Score",
      value: statsLoading
        ? null
        : `${Math.round((stats?.averageRiskScore ?? 0) * 100)}%`,
      icon: TrendingUp,
      color: "text-foreground",
      bgColor: "bg-muted",
    },
    {
      label: "Normal",
      value: statsLoading ? null : Number(stats?.normalCount ?? 0),
      icon: Activity,
      color: "text-normal",
      bgColor: "bg-normal",
    },
    {
      label: "Osteopenia",
      value: statsLoading ? null : Number(stats?.osteopeniaCount ?? 0),
      icon: Activity,
      color: "text-osteopenia",
      bgColor: "bg-osteopenia",
    },
    {
      label: "Osteoporosis",
      value: statsLoading ? null : Number(stats?.osteoporosisCount ?? 0),
      icon: Activity,
      color: "text-osteoporosis",
      bgColor: "bg-osteoporosis",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
              <Stethoscope className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Doctor Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Patient records & bone health analytics
              </p>
            </div>
          </div>
          <Button
            onClick={() => onNavigate("assessment")}
            className="hidden sm:flex bg-primary text-primary-foreground gap-2"
            size="sm"
          >
            <Activity className="h-4 w-4" />
            New Assessment
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {statCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="border-border shadow-card">
                  <CardContent className="pt-5 pb-4 px-4">
                    <div
                      className={`h-9 w-9 rounded-lg ${card.bgColor} flex items-center justify-center mb-3`}
                    >
                      <Icon className={`h-4 w-4 ${card.color}`} />
                    </div>
                    {statsLoading ? (
                      <Skeleton className="h-8 w-16 mb-1" />
                    ) : (
                      <p
                        className={`font-display text-2xl font-bold ${card.color}`}
                      >
                        {card.value}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {card.label}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10"
            />
          </div>
          <div className="flex gap-2">
            {(
              [
                "all",
                "Normal",
                "Osteopenia",
                "Osteoporosis",
              ] as FilterClassification[]
            ).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilterClass(f)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                  filterClass === f
                    ? f === "all"
                      ? "bg-primary text-primary-foreground border-primary"
                      : f === "Normal"
                        ? "badge-normal border-current"
                        : f === "Osteopenia"
                          ? "badge-osteopenia border-current"
                          : "badge-osteoporosis border-current"
                    : "border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {f === "all" ? "All" : f}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Records Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="border-border shadow-card overflow-hidden">
            <CardHeader className="pb-0 pt-5 px-6">
              <div className="flex items-center justify-between">
                <CardTitle className="font-display text-lg">
                  Patient Records
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {filteredRecords.length} of {records?.length ?? 0}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0 mt-4">
              {recordsLoading ? (
                <div className="p-6 space-y-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
                    <Skeleton key={i} className="h-14 w-full rounded-xl" />
                  ))}
                </div>
              ) : recordsError ? (
                <div className="p-12 text-center">
                  <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    Failed to load records. Please try again.
                  </p>
                </div>
              ) : filteredRecords.length === 0 ? (
                <div className="p-12 text-center">
                  <Users className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="font-medium text-foreground mb-1">
                    No records found
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {records?.length === 0
                      ? "No patient assessments have been submitted yet."
                      : "Try adjusting your search or filter."}
                  </p>
                  {records?.length === 0 && (
                    <Button
                      onClick={() => onNavigate("assessment")}
                      size="sm"
                      className="bg-primary text-primary-foreground"
                    >
                      Add First Assessment
                    </Button>
                  )}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Patient
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                          Age/Gender
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Classification
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                          Risk Score
                        </th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                          Date
                        </th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.map((record, i) => (
                        <motion.tr
                          key={record.id.toString()}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.04 }}
                          className="border-b border-border/50 hover:bg-muted/20 transition-colors cursor-pointer"
                          onClick={() => setSelectedRecord(record)}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                <span className="text-sm font-bold text-primary">
                                  {record.name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <span className="font-medium text-sm text-foreground">
                                {record.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 hidden sm:table-cell">
                            <span className="text-sm text-muted-foreground">
                              {Number(record.age)} / {record.gender}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <ClassificationBadge
                              classification={record.classification}
                              size="sm"
                            />
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <div className="flex items-center gap-2">
                              <Progress
                                value={Math.round(record.riskScore * 100)}
                                className="w-20 h-1.5"
                              />
                              <span className="text-sm font-medium text-foreground">
                                {Math.round(record.riskScore * 100)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-4 hidden lg:table-cell">
                            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              {formatDate(record.timestamp)}
                            </span>
                          </td>
                          <td
                            className="px-6 py-4 text-right"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                                onClick={() => setSelectedRecord(record)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                onClick={() => setDeleteConfirmId(record.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Patient Detail Modal */}
        <Dialog
          open={!!selectedRecord}
          onOpenChange={(open) => !open && setSelectedRecord(null)}
        >
          {selectedRecord && (
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto custom-scroll">
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="font-display text-xl">
                      {selectedRecord.name}
                    </DialogTitle>
                    <DialogDescription>
                      Assessment from {formatDate(selectedRecord.timestamp)}
                    </DialogDescription>
                  </div>
                  <ClassificationBadge
                    classification={selectedRecord.classification}
                  />
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-2">
                {/* Risk Gauge */}
                <div className="flex justify-center">
                  <RiskGauge
                    score={Math.round(selectedRecord.riskScore * 100)}
                    size={180}
                  />
                </div>

                <Separator />

                {/* Clinical Data Grid */}
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Clinical Data
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      {
                        label: "Age",
                        value: `${Number(selectedRecord.age)} yrs`,
                      },
                      { label: "Gender", value: selectedRecord.gender },
                      { label: "BMI", value: selectedRecord.bmi.toFixed(1) },
                      {
                        label: "T-Score",
                        value: selectedRecord.tScore.toFixed(1),
                      },
                      {
                        label: "Vitamin D",
                        value: `${selectedRecord.vitaminD} ng/mL`,
                      },
                      {
                        label: "Calcium",
                        value: `${selectedRecord.calcium} mg/dL`,
                      },
                      {
                        label: "Activity",
                        value: selectedRecord.activityLevel,
                      },
                      {
                        label: "Fracture Risk",
                        value: `${Math.round(selectedRecord.fractureProbability * 100)}%`,
                      },
                    ].map(({ label, value }) => (
                      <div key={label} className="rounded-lg bg-muted/40 p-3">
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="font-semibold text-sm text-foreground mt-0.5">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk Factor Flags */}
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Risk Factor Flags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        label: "Family History",
                        active: selectedRecord.familyHistory,
                      },
                      { label: "Smoking", active: selectedRecord.smoking },
                      { label: "Alcohol Use", active: selectedRecord.alcohol },
                    ].map(({ label, active }) => (
                      <span
                        key={label}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                          active
                            ? "badge-osteoporosis"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {active ? "⚠" : "✓"} {label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                {selectedRecord.recommendations.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                      AI Recommendations
                    </h3>
                    <ul className="space-y-2">
                      {selectedRecord.recommendations.map((rec, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: recommendation order is stable
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="h-5 w-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-sm text-foreground">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <DialogFooter className="gap-2 mt-4">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setDeleteConfirmId(selectedRecord.id)}
                  className="gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Record
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedRecord(null)}
                >
                  <X className="h-4 w-4 mr-2" />
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteConfirmId !== null}
          onOpenChange={(open) => !open && setDeleteConfirmId(null)}
        >
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle className="font-display">
                Delete Patient Record?
              </DialogTitle>
              <DialogDescription>
                This action cannot be undone. The patient record and all
                associated data will be permanently deleted.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                onClick={() => setDeleteConfirmId(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() =>
                  deleteConfirmId !== null && handleDelete(deleteConfirmId)
                }
                disabled={deleteMutation.isPending}
                className="gap-2"
              >
                {deleteMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Sort indicator for expandability */}
        <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground">
          <ChevronDown className="h-3 w-3" />
          Sorted by most recent
        </div>
      </div>
    </div>
  );
}
