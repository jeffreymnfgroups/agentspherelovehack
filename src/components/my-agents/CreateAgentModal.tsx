"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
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
import { useAppStore } from "@/lib/store/appStore";
import { createAgentSchema, type CreateAgentInput } from "@/lib/validations";
import { getCategoryConfig } from "@/lib/utils";
import { toastAgent } from "@/lib/utils/toast";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Marketing", "Recruitment", "Sales", "Finance", "Operations"] as const;
const COST_MODELS = ["per-task", "monthly", "per-hour"] as const;
const INTEGRATION_OPTIONS = [
  "Google Ads",
  "HubSpot",
  "Slack",
  "Stripe",
  "Notion",
  "Salesforce",
  "Zendesk",
  "Jira",
];

export function CreateAgentModal() {
  const router = useRouter();
  const activeModal = useAppStore((s) => s.activeModal);
  const setActiveModal = useAppStore((s) => s.setActiveModal);
  const open = activeModal === "create_agent";
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [integrations, setIntegrations] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<CreateAgentInput>({
    resolver: zodResolver(createAgentSchema),
    defaultValues: {
      name: "",
      category: "Marketing",
      subcategory: "",
      tier: "Standard",
      costModel: "per-task",
      costRate: 0,
      bio: "",
      skills: [],
      integrations: [],
    },
  });

  const category = watch("category");
  const costModel = watch("costModel");
  const bio = watch("bio") ?? "";
  const bioLength = bio.length;

  const addSkill = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (trimmed && !skills.includes(trimmed)) {
        const next = [...skills, trimmed];
        setSkills(next);
        setValue("skills", next);
        setSkillInput("");
      }
    },
    [skills, setValue]
  );

  const removeSkill = useCallback(
    (index: number) => {
      const next = skills.filter((_, i) => i !== index);
      setSkills(next);
      setValue("skills", next);
    },
    [skills, setValue]
  );

  const toggleIntegration = useCallback(
    (name: string) => {
      const next = integrations.includes(name)
        ? integrations.filter((i) => i !== name)
        : [...integrations, name];
      setIntegrations(next);
      setValue("integrations", next);
    },
    [integrations, setValue]
  );

  const onClose = useCallback(() => {
    setActiveModal(null);
    reset();
    setSkills([]);
    setSkillInput("");
    setIntegrations([]);
  }, [setActiveModal, reset]);

  const onSubmit = useCallback(
    (data: CreateAgentInput) => {
      const payload = { ...data, tier: data.tier ?? "Standard" };
      toastAgent(payload.name, "Agent created and added to your roster");
      onClose();
      router.push("/my-agents");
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
            Create New Agent
          </DialogTitle>
          <DialogDescription className="text-[14px] text-[#94A3B8]">
            Add an agent to your roster. Fill in the details below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Agent Name
            </label>
            <input
              {...register("name")}
              className="w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none"
              placeholder="e.g. NexusSEO"
            />
            {errors.name && (
              <p className="mt-1 text-[12px] text-[#EF4444]">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Category
            </label>
            <Select
              value={category}
              onValueChange={(v) => setValue("category", v as CreateAgentInput["category"])}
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
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Subcategory
            </label>
            <input
              {...register("subcategory")}
              className="w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none"
              placeholder="e.g. Programmatic SEO"
            />
            {errors.subcategory && (
              <p className="mt-1 text-[12px] text-[#EF4444]">{errors.subcategory.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Skills (type and press Enter)
            </label>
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
              className="w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none"
              placeholder="Add a skill"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.map((s, i) => (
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
            {errors.skills && (
              <p className="mt-1 text-[12px] text-[#EF4444]">{errors.skills.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Cost Model
            </label>
            <div className="flex gap-2">
              {COST_MODELS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setValue("costModel", m)}
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2 text-[13px] font-medium transition-colors",
                    costModel === m
                      ? "border-[#4F8EF7] bg-[#1E3A6E] text-[#4F8EF7]"
                      : "border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:border-[#2A3F6B]"
                  )}
                >
                  {m === "per-task" ? "Per task" : m === "monthly" ? "Monthly" : "Per hour"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Cost Rate (USD)
            </label>
            <input
              type="number"
              min={0}
              step={0.01}
              {...register("costRate", { valueAsNumber: true })}
              className="w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] focus:border-[#4F8EF7] focus:outline-none"
              placeholder="0"
            />
            {errors.costRate && (
              <p className="mt-1 text-[12px] text-[#EF4444]">{errors.costRate.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Bio (max 200 characters)
            </label>
            <textarea
              {...register("bio")}
              maxLength={200}
              rows={3}
              className="w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2.5 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none"
              placeholder="Short description of what this agent does..."
            />
            <div className="mt-1 flex justify-end">
              <span className="text-[12px] text-[#475569]">{bioLength}/200</span>
            </div>
            {errors.bio && (
              <p className="mt-1 text-[12px] text-[#EF4444]">{errors.bio.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-[#94A3B8]">
              Integrations
            </label>
            <div className="grid grid-cols-2 gap-2">
              {INTEGRATION_OPTIONS.map((name) => (
                <label
                  key={name}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[13px] text-[#F8FAFC] hover:bg-[#1E2D4A]"
                >
                  <input
                    type="checkbox"
                    checked={integrations.includes(name)}
                    onChange={() => toggleIntegration(name)}
                    className="h-4 w-4 rounded border-[#1E2D4A] bg-[#0F1629] text-[#4F8EF7] focus:ring-[#4F8EF7]"
                  />
                  {name}
                </label>
              ))}
            </div>
          </div>

          <DialogFooter className="gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#4F8EF7] hover:bg-[#3B7EF6]">
              Create Agent
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
