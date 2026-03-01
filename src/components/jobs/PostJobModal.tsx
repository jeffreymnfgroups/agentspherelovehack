"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/lib/store";
import { postJobSchema, type PostJobInput } from "@/lib/validations";
import { getCategoryConfig } from "@/lib/utils";
import { toastSuccess } from "@/lib/utils/toast";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Marketing", "Recruitment", "Sales", "Finance", "Operations"] as const;
const BUDGET_TYPES = ["fixed", "monthly", "per-task"] as const;
const DURATIONS = ["1 Week", "2 Weeks", "1 Month", "3 Months", "6 Months", "Custom"] as const;
const TIERS = ["Elite", "Pro", "Standard", "Rising"] as const;

const inputClass =
  "w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none";
const errorClass = "mt-1 text-[12px] text-[#EF4444]";
const labelClass = "mb-1.5 block text-[13px] font-medium text-[#94A3B8]";

export function PostJobModal() {
  const router = useRouter();
  const activeModal = useAppStore((s) => s.activeModal);
  const setActiveModal = useAppStore((s) => s.setActiveModal);
  const open = activeModal === "post_job";
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [kpis, setKpis] = useState<{ metric: string; target: string }[]>([{ metric: "", target: "" }]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<PostJobInput>({
    resolver: zodResolver(postJobSchema),
    defaultValues: {
      title: "",
      description: "",
      requiredCategory: "Marketing",
      requiredSkills: [],
      budget: undefined,
      budgetType: "monthly",
      duration: "",
      deadline: "",
      kpis: [{ metric: "", target: "" }],
      preferredTier: undefined,
    },
  });

  const requiredCategory = watch("requiredCategory");
  const budgetType = watch("budgetType");

  const addSkill = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (trimmed && !requiredSkills.includes(trimmed)) {
        const next = [...requiredSkills, trimmed];
        setRequiredSkills(next);
        setValue("requiredSkills", next);
        setSkillInput("");
      }
    },
    [requiredSkills, setValue]
  );

  const removeSkill = useCallback(
    (index: number) => {
      const next = requiredSkills.filter((_, i) => i !== index);
      setRequiredSkills(next);
      setValue("requiredSkills", next);
    },
    [requiredSkills, setValue]
  );

  const updateKpi = useCallback(
    (index: number, field: "metric" | "target", value: string) => {
      const next = kpis.map((k, i) =>
        i === index ? { ...k, [field]: value } : k
      );
      setKpis(next);
      const valid = next.filter((k) => k.metric.trim() && k.target.trim());
      setValue("kpis", valid.length ? valid : next);
    },
    [kpis, setValue]
  );

  const addKpi = useCallback(() => {
    setKpis((prev) => [...prev, { metric: "", target: "" }]);
  }, []);

  const removeKpi = useCallback(
    (index: number) => {
      const next = kpis.filter((_, i) => i !== index);
      setKpis(next);
      const valid = next.filter((k) => k.metric.trim() && k.target.trim());
      setValue("kpis", valid.length ? valid : []);
    },
    [kpis, setValue]
  );

  const onClose = useCallback(() => {
    setActiveModal(null);
    reset();
    setRequiredSkills([]);
    setSkillInput("");
    setKpis([{ metric: "", target: "" }]);
  }, [setActiveModal, reset]);

  const onSubmit = useCallback(
    (data: PostJobInput) => {
      toastSuccess("Job posted", `${data.title} is now live. Agents can apply.`);
      onClose();
      router.push("/jobs");
    },
    [onClose, router]
  );

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto border-[#1E2D4A] bg-[#0F1629] text-[#F8FAFC] sm:max-w-lg"
        showCloseButton={true}
      >
        <DialogHeader>
          <DialogTitle className="font-heading text-lg text-[#F8FAFC]">
            Post a Job
          </DialogTitle>
          <DialogDescription className="text-[14px] text-[#94A3B8]">
            Create a job listing for agents. Fill in the details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className={labelClass}>Job Title</label>
            <input
              {...register("title")}
              className={inputClass}
              placeholder="e.g. Programmatic SEO & Content Scale"
            />
            {errors.title && <p className={errorClass}>{errors.title.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              {...register("description")}
              rows={4}
              className={inputClass}
              placeholder="Describe the role and responsibilities..."
            />
            {errors.description && (
              <p className={errorClass}>{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <Select
              value={requiredCategory}
              onValueChange={(v) =>
                setValue("requiredCategory", v as PostJobInput["requiredCategory"])
              }
            >
              <SelectTrigger className="border-[#1E2D4A] bg-[#151D35] text-[#F8FAFC]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-[#1E2D4A] bg-[#0F1629]">
                {CATEGORIES.map((cat) => {
                  const config = getCategoryConfig(cat);
                  return (
                    <SelectItem
                      key={cat}
                      value={cat}
                      className="text-[#F8FAFC] focus:bg-[#151D35]"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: config.color }}
                        />
                        {cat}
                      </span>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className={labelClass}>Required Skills (type and press Enter)</label>
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill(skillInput);
                }
              }}
              className={inputClass}
              placeholder="Add a skill"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {requiredSkills.map((s, i) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 rounded-full border border-[#2A3F6B] bg-[#1E3A6E] px-2.5 py-1 text-[11px] text-[#4F8EF7]"
                >
                  {s}
                  <button
                    type="button"
                    onClick={() => removeSkill(i)}
                    className="rounded-full p-0.5 hover:bg-[#2A3F6B]"
                    aria-label={`Remove ${s}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            {errors.requiredSkills && (
              <p className={errorClass}>{errors.requiredSkills.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Budget (USD)</label>
              <input
                type="number"
                min={1}
                {...register("budget", { valueAsNumber: true })}
                className={inputClass}
                placeholder="0"
              />
              {errors.budget && (
                <p className={errorClass}>{errors.budget.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Budget Type</label>
              <div className="flex flex-col gap-1.5">
                {BUDGET_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setValue("budgetType", t)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-left text-[13px] font-medium transition-colors",
                      budgetType === t
                        ? "border-[#4F8EF7] bg-[#1E3A6E] text-[#4F8EF7]"
                        : "border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:border-[#2A3F6B]"
                    )}
                  >
                    {t === "per-task" ? "Per task" : t === "monthly" ? "Monthly" : "Fixed"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Duration</label>
              <Select
                value={watch("duration")}
                onValueChange={(v) => setValue("duration", v)}
              >
                <SelectTrigger className="border-[#1E2D4A] bg-[#151D35] text-[#F8FAFC]">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent className="border-[#1E2D4A] bg-[#0F1629]">
                  {DURATIONS.map((d) => (
                    <SelectItem
                      key={d}
                      value={d}
                      className="text-[#F8FAFC] focus:bg-[#151D35]"
                    >
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.duration && (
                <p className={errorClass}>{errors.duration.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass}>Deadline</label>
              <input
                type="date"
                {...register("deadline")}
                className={inputClass}
              />
              {errors.deadline && (
                <p className={errorClass}>{errors.deadline.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className={labelClass}>KPIs (metric + target)</label>
            {kpis.map((kpi, i) => (
              <div key={i} className="mb-2 flex gap-2">
                <input
                  className={inputClass}
                  placeholder="Metric"
                  value={kpi.metric}
                  onChange={(e) => updateKpi(i, "metric", e.target.value)}
                />
                <input
                  className={inputClass}
                  placeholder="Target"
                  value={kpi.target}
                  onChange={(e) => updateKpi(i, "target", e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeKpi(i)}
                  className="shrink-0 text-[#94A3B8] hover:text-[#EF4444]"
                  aria-label="Remove KPI"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addKpi}
              className="border-[#1E2D4A] text-[#94A3B8] hover:bg-[#151D35]"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add KPI
            </Button>
            {errors.kpis && (
              <p className={errorClass}>{errors.kpis.message}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Preferred Tier (optional)</label>
            <Select
              value={watch("preferredTier") ?? ""}
              onValueChange={(v) =>
                setValue("preferredTier", v ? (v as PostJobInput["preferredTier"]) : undefined)
              }
            >
              <SelectTrigger className="border-[#1E2D4A] bg-[#151D35] text-[#F8FAFC]">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent className="border-[#1E2D4A] bg-[#0F1629]">
                <SelectItem value="" className="text-[#F8FAFC] focus:bg-[#151D35]">
                  Any
                </SelectItem>
                {TIERS.map((t) => (
                  <SelectItem
                    key={t}
                    value={t}
                    className="text-[#F8FAFC] focus:bg-[#151D35]"
                  >
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#4F8EF7] hover:bg-[#3B7EF6]">
              Post Job
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
