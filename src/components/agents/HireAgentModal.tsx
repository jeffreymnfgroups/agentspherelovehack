"use client";

import * as React from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Dialog as DialogPrimitive } from "radix-ui";
import { DialogTitle } from "@/components/ui/dialog";
import { XIcon, Check, ChevronRight, GripVertical, Printer } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCategoryConfig, formatCostModel } from "@/lib/utils";
import { defineScopeSchema, type DefineScopeInput } from "@/lib/validations";
import type { Agent, AgentTier } from "@/lib/types";
import { nanoid } from "nanoid";
import { toastAgent } from "@/lib/utils/toast";

const TIER_STYLES: Record<AgentTier, { bg: string; text: string }> = {
  Elite: { bg: "#451A03", text: "#EAB308" },
  Pro: { bg: "#1E3A6E", text: "#4F8EF7" },
  Standard: { bg: "#151D35", text: "#94A3B8" },
  Rising: { bg: "#14532D", text: "#22C55E" },
};

function scoreToStrokeColor(score: number): string {
  if (score > 85) return "#22C55E";
  if (score >= 70) return "#4F8EF7";
  if (score >= 50) return "#EAB308";
  return "#EF4444";
}

function PerformanceRing({ score }: { score: number }) {
  const stroke = scoreToStrokeColor(score);
  const r = 32;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-[72px] w-[72px] shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#151D35" strokeWidth="6" />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-[18px] font-bold text-[#F8FAFC]">{Math.round(score)}</span>
        <span className="text-[9px] text-[#475569]">score</span>
      </div>
    </div>
  );
}

function Step1ReviewAgent({ agent }: { agent: Agent }) {
  const categoryConfig = getCategoryConfig(agent.category);
  const tierStyle = TIER_STYLES[agent.tier];
  const bullets = (agent.specializations ?? []).slice(0, 3);

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-[20px] font-semibold text-[#F8FAFC]">Review Agent</h2>
      <CardSpotlight className="rounded-2xl border border-[#1E2D4A] bg-[#151D35] p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={agent.avatar}
              alt=""
              className="h-14 w-14 shrink-0 rounded-xl border border-[#1E2D4A] object-cover"
            />
            <div>
              <p className="font-heading text-base font-semibold text-[#F8FAFC]">{agent.name}</p>
              <span
                className="inline-block rounded-full px-2 py-0.5 text-[11px] font-medium"
                style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
              >
                {agent.tier}
              </span>
              <span
                className="ml-2 inline-flex items-center gap-1 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]"
                style={{ color: categoryConfig.color }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryConfig.color }} />
                {categoryConfig.label}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <PerformanceRing score={agent.performanceScore} />
            <div className="text-[13px] font-medium text-[#F8FAFC]">
              {formatCostModel(agent.costModel, agent.costRate)}
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 rounded-xl border border-[#1E2D4A] bg-[#0F1629] px-4 py-3">
          <div>
            <p className="text-[11px] text-[#475569]">Success Rate</p>
            <p className="font-heading text-sm font-semibold text-[#F8FAFC]">{agent.successRate}%</p>
          </div>
          <div>
            <p className="text-[11px] text-[#475569]">Tasks</p>
            <p className="font-heading text-sm font-semibold text-[#F8FAFC]">{agent.tasksCompleted.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#475569]">Avg Rating</p>
            <p className="font-heading text-sm font-semibold text-[#F8FAFC]">
              {agent.avgRating} ({agent.reviewCount})
            </p>
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-[13px] font-medium text-[#F8FAFC]">Why hire this agent</p>
          <ul className="space-y-1.5">
            {bullets.map((s, i) => (
              <li key={i} className="flex items-center gap-2 text-[13px] text-[#94A3B8]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F8EF7]" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </CardSpotlight>
    </div>
  );
}

const DURATION_OPTIONS = ["1 Week", "2 Weeks", "1 Month", "3 Months", "Custom"] as const;

const inputClass =
  "w-full rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none";
const errorClass = "mt-1 text-[11px] text-[#EF4444]";

function KpiRow({
  id,
  index,
  register,
  onRemove,
  canRemove,
}: {
  id: string;
  index: number;
  register: ReturnType<typeof useForm<DefineScopeInput>>["register"];
  onRemove: () => void;
  canRemove: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center gap-2 rounded-xl border border-[#1E2D4A] bg-[#151D35] px-2 py-1.5",
        isDragging && "border-[#2A3F6B]"
      )}
    >
      <button
        type="button"
        className="touch-none cursor-grab rounded p-0.5 text-[#475569] hover:text-[#94A3B8] active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <input
        {...register(`kpis.${index}.metric`)}
        placeholder="Metric"
        className={cn(inputClass, "flex-1 min-w-0 border-0 py-1.5")}
      />
      <span className="text-[#475569]">:</span>
      <input
        {...register(`kpis.${index}.target`)}
        placeholder="Target"
        className={cn(inputClass, "flex-1 min-w-0 border-0 py-1.5")}
      />
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[#475569] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]"
          aria-label="Remove KPI"
        >
          <XIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function Step2DefineScope({
  agent,
  form,
}: {
  agent: Agent;
  form: ReturnType<typeof useForm<DefineScopeInput>>;
}) {
  const { register, control, formState, watch } = form;
  const { errors } = formState;
  const { fields, append, remove, move } = useFieldArray({ control, name: "kpis" });
  const budgetHardLimit = watch("budgetHardLimit");
  const startDateStr = watch("startDate");
  const startDate = startDateStr ? new Date(startDateStr) : undefined;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = fields.findIndex((f) => String(f.id) === active.id);
      const newIndex = fields.findIndex((f) => String(f.id) === over.id);
      if (oldIndex >= 0 && newIndex >= 0) move(oldIndex, newIndex);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-[20px] font-semibold text-[#F8FAFC]">Define Scope</h2>
      <form id="define-scope-form" className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="mb-1.5 block text-[14px] font-medium text-[#F8FAFC]">Objective</label>
          <textarea
            {...register("objective")}
            placeholder="Describe what you need this agent to achieve..."
            className={cn(inputClass, "min-h-[80px] resize-none")}
          />
          {errors.objective && <p className={errorClass}>{errors.objective.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[14px] font-medium text-[#F8FAFC]">Budget</label>
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-[#F8FAFC]">$</span>
            <input
              type="number"
              min={1}
              {...register("budget", { valueAsNumber: true })}
              className={cn(inputClass, "w-24")}
            />
            <span className="text-[14px] text-[#475569]">/</span>
            <span className="text-[14px] text-[#94A3B8]">
              {formatCostModel(agent.costModel, agent.costRate)}
            </span>
          </div>
          {errors.budget && <p className={errorClass}>{errors.budget.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[14px] font-medium text-[#F8FAFC]">Duration</label>
          <Controller
            name="duration"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  className={cn(inputClass, "w-full h-10")}
                >
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent className="border-[#1E2D4A] bg-[#151D35]">
                  {DURATION_OPTIONS.map((opt) => (
                    <SelectItem key={opt} value={opt} className="text-[#F8FAFC] focus:bg-[#1E2D4A]">
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.duration && <p className={errorClass}>{errors.duration.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[14px] font-medium text-[#F8FAFC]">KPIs</label>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={fields.map((f) => String(f.id))} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {fields.map((field, index) => (
                  <KpiRow
                    key={field.id}
                    id={String(field.id)}
                    index={index}
                    register={register}
                    onRemove={() => remove(index)}
                    canRemove={fields.length > 0}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <button
            type="button"
            onClick={() => append({ metric: "", target: "" })}
            disabled={fields.length >= 5}
            className="mt-2 flex h-9 w-full items-center justify-center rounded-xl border border-dashed border-[#1E2D4A] text-[14px] text-[#4F8EF7] hover:bg-[#151D35] disabled:opacity-50"
          >
            Add KPI +
          </button>
          {errors.kpis?.root && <p className={errorClass}>{errors.kpis.root.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[14px] font-medium text-[#F8FAFC]">Start Date</label>
          <Controller
            name="startDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                value={startDate}
                onChange={(d) => field.onChange(d ? d.toISOString().slice(0, 10) : "")}
                placeholder="Pick start date"
              />
            )}
          />
          {errors.startDate && <p className={errorClass}>{errors.startDate.message}</p>}
        </div>
        <div className="flex items-center justify-between rounded-xl border border-[#1E2D4A] bg-[#151D35] px-4 py-3">
          <label className="text-[14px] text-[#F8FAFC]">Human Approval Mode</label>
          <Controller
            name="humanApprovalMode"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            )}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-[#1E2D4A] bg-[#151D35] px-4 py-3">
            <label className="text-[14px] text-[#F8FAFC]">Budget Hard Limit</label>
            <Controller
              name="budgetHardLimit"
              control={control}
              render={({ field }) => (
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
          </div>
          {budgetHardLimit && (
            <div className="rounded-xl border border-[#1E2D4A] bg-[#151D35] px-4 py-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#F8FAFC]">Hard limit %</span>
                <Controller
                  name="budgetHardLimitPercent"
                  control={control}
                  render={({ field }) => (
                    <Slider
                      value={[field.value ?? 80]}
                      onValueChange={([v]) => field.onChange(v)}
                      min={0}
                      max={100}
                      className="w-32"
                    />
                  )}
                />
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

const STEPS = [
  { key: 1, label: "Review Agent" },
  { key: 2, label: "Define Scope" },
  { key: 3, label: "Contract" },
  { key: 4, label: "Confirm" },
] as const;

function Step3ContractPreview({
  agent,
  scopeData,
  contractId,
}: {
  agent: Agent;
  scopeData: DefineScopeInput;
  contractId: string;
}) {
  const tierStyle = TIER_STYLES[agent.tier];
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const objectiveTrunc =
    scopeData.objective.length > 60 ? scopeData.objective.slice(0, 60) + "…" : scopeData.objective;
  const scopeBullets = scopeData.kpis?.length
    ? scopeData.kpis.map((k) => `${k.metric}: ${k.target}`)
    : ["—"];

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-[20px] font-semibold text-[#F8FAFC]">Smart Contract</h2>
      <div
        id="contract-preview"
        className="rounded-2xl border border-[#1E2D4A] bg-[#151D35] p-6 text-[#F8FAFC]"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-heading text-[14px] font-semibold text-[#F8FAFC]">AgentSphere Contract</span>
          <span className="font-mono text-[12px] text-[#475569]">{contractId}</span>
        </div>
        <p className="mb-4 text-[12px] text-[#475569]">{dateStr}</p>
        <hr className="border-[#1E2D4A] mb-4" />
        <div className="space-y-3 text-[13px]">
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Party A</span>
            <span className="text-[#F8FAFC]">Your Name</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Party B</span>
            <span className="flex items-center gap-2 text-[#F8FAFC]">
              {agent.name}
              <span
                className="rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
              >
                {agent.tier}
              </span>
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Objective</span>
            <span className="text-right text-[#F8FAFC]">{objectiveTrunc}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="shrink-0 text-[#475569]">Scope</span>
            <ul className="list-inside list-disc text-right text-[#F8FAFC]">
              {scopeBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Duration</span>
            <span className="text-[#F8FAFC]">{scopeData.duration}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Total Budget</span>
            <span className="font-semibold text-[#F8FAFC]">${scopeData.budget.toLocaleString()}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Payment Trigger</span>
            <span className="text-[#F8FAFC]">On KPI Validation</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Governance</span>
            <span className="text-[#F8FAFC]">Full audit logging enabled</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#475569]">Approval Mode</span>
            <span className="text-[#F8FAFC]">
              {scopeData.humanApprovalMode ? "Enabled" : "Disabled"}
            </span>
          </div>
        </div>
        <hr className="border-[#1E2D4A] my-4" />
        <p className="text-center text-[11px] text-[#475569]">
          Generated by AgentSphere • {now.toLocaleString()}
        </p>
      </div>
      <Button
        type="button"
        variant="outline"
        className="w-full border-[#1E2D4A] text-[13px] text-[#94A3B8] hover:bg-[#151D35]"
        onClick={() => window.print()}
      >
        <Printer className="mr-2 h-4 w-4" />
        Download Preview
      </Button>
    </div>
  );
}

function Step4Confirm({
  agent,
  contractId,
  onClose,
}: {
  agent: Agent;
  contractId: string;
  onClose: () => void;
}) {
  const didToast = React.useRef(false);

  React.useEffect(() => {
    if (didToast.current) return;
    didToast.current = true;
    toastAgent(agent.name, "Successfully hired and contract activated");
  }, [agent.name]);

  const goToMyAgents = () => {
    onClose();
    if (typeof window !== "undefined") window.location.href = "/my-agents";
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-8">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#4F8EF7] opacity-10" style={{ animationDuration: "1.5s" }} />
        <div className="absolute inset-2 rounded-full bg-[#4F8EF7] opacity-10" />
        <div className="absolute inset-4 flex items-center justify-center rounded-full bg-[#151D35]">
          <Check className="h-10 w-10 text-[#4F8EF7]" strokeWidth={2} />
        </div>
      </div>
      <h2 className="font-heading text-[24px] font-semibold text-[#F8FAFC]">Contract Activated</h2>
      <span className="rounded-lg border border-[#1E2D4A] bg-[#151D35] px-3 py-1.5 font-mono text-[13px] text-[#F8FAFC]">
        {contractId}
      </span>
      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          className="border-[#1E2D4A] text-[#94A3B8] hover:bg-[#151D35]"
          onClick={onClose}
        >
          View Contract
        </Button>
        <Button
          type="button"
          className="bg-[#4F8EF7] text-white hover:bg-[#3B7EF6]"
          onClick={goToMyAgents}
        >
          Go to My Agents
        </Button>
      </div>
    </div>
  );
}

function StepIndicator({
  currentStep,
  completedSteps,
}: {
  currentStep: number;
  completedSteps: Set<number>;
}) {
  return (
    <div className="flex shrink-0 items-center border-b border-[#1E2D4A] px-6 py-4">
      {STEPS.map((step, index) => {
        const isActive = currentStep === step.key;
        const isCompleted = completedSteps.has(step.key);
        const isInactive = !isActive && !isCompleted;
        const lineCompleted = index > 0 && completedSteps.has(STEPS[index - 1].key);

        return (
          <React.Fragment key={step.key}>
            {index > 0 && (
              <div
                className="h-px flex-1 min-w-0 max-w-[40px] shrink"
                style={{ backgroundColor: lineCompleted ? "#4F8EF7" : "#1E2D4A" }}
              />
            )}
            <div className="flex shrink-0 flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-medium transition-colors",
                  isActive && "border-[#4F8EF7] bg-[#4F8EF7] text-white",
                  isCompleted && "border-[#1E3A6E] bg-[#1E3A6E] text-[#4F8EF7]",
                  isInactive && "border-[#1E2D4A] bg-transparent text-[#475569]"
                )}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : step.key}
              </div>
              <span
                className={cn(
                  "whitespace-nowrap text-[11px]",
                  isActive && "text-[#F8FAFC]",
                  isCompleted && "text-[#94A3B8]",
                  isInactive && "text-[#475569]"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className="h-px flex-1 min-w-0 max-w-[40px] shrink"
                style={{ backgroundColor: isCompleted ? "#4F8EF7" : "#1E2D4A" }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export interface HireAgentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agent: Agent | null;
}

export function HireAgentModal({ open, onOpenChange, agent }: HireAgentModalProps) {
  const [step, setStep] = React.useState(1);
  const [scopeData, setScopeData] = React.useState<DefineScopeInput | null>(null);
  const [contractId, setContractId] = React.useState<string | null>(null);

  const scopeForm = useForm<DefineScopeInput>({
    resolver: zodResolver(defineScopeSchema),
    defaultValues: {
      objective: "",
      budget: agent?.costRate ?? 100,
      duration: "1 Month",
      kpis: [],
      startDate: "",
      humanApprovalMode: false,
      budgetHardLimit: false,
      budgetHardLimitPercent: 80,
    },
  });

  React.useEffect(() => {
    if (open) {
      setStep(1);
      setScopeData(null);
      setContractId(null);
    }
  }, [open]);

  React.useEffect(() => {
    if (agent && open) {
      scopeForm.reset({
        objective: "",
        budget: agent.costRate,
        duration: "1 Month",
        kpis: [],
        startDate: "",
        humanApprovalMode: false,
        budgetHardLimit: false,
        budgetHardLimitPercent: 80,
      });
    }
  }, [agent?.id, open]);

  const completedSteps = React.useMemo(
    () => new Set(Array.from({ length: step - 1 }, (_, i) => i + 1)),
    [step]
  );

  const handleNext = React.useCallback(() => {
    if (step === 2) {
      scopeForm.trigger().then((ok) => {
        if (ok) {
          setScopeData(scopeForm.getValues());
          setContractId("AGS-" + nanoid(6));
          setStep(3);
        }
      });
    } else if (step < 4) {
      setStep((s) => s + 1);
    }
  }, [step, scopeForm]);

  if (!agent) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 pointer-events-none opacity-[0.15]">
            <BackgroundGradientAnimation
              gradientBackgroundStart="rgb(15, 22, 41)"
              gradientBackgroundEnd="rgb(15, 22, 41)"
              firstColor="30, 45, 74"
              secondColor="79, 142, 247"
              thirdColor="30, 58, 110"
              fourthColor="30, 45, 74"
              fifthColor="30, 45, 74"
              size="50%"
              interactive={false}
              containerClassName="!h-full !w-full"
            />
          </div>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            className={cn(
              "fixed top-[50%] left-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%]",
              "rounded-2xl border border-[#1E2D4A] bg-[#0F1629]",
              "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200 outline-none shadow-lg",
              "flex max-h-[90vh] min-h-0 flex-col overflow-hidden"
            )}
          >
            <DialogTitle className="sr-only">
              Hire agent{agent ? `: ${agent.name}` : ""}
            </DialogTitle>
            <StepIndicator currentStep={step} completedSteps={completedSteps} />

            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-5 no-visible-scrollbar">
              {step === 1 && <Step1ReviewAgent agent={agent} />}
              {step === 2 && <Step2DefineScope agent={agent} form={scopeForm} />}
              {step === 3 && scopeData && contractId && (
                <Step3ContractPreview agent={agent} scopeData={scopeData} contractId={contractId} />
              )}
              {step === 4 && scopeData && contractId && (
                <Step4Confirm agent={agent} contractId={contractId} onClose={() => onOpenChange(false)} />
              )}
            </div>

            <div className="flex shrink-0 items-center justify-between border-t border-[#1E2D4A] px-6 py-4">
              <div>
                {step > 1 && step < 4 && (
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-[#475569] hover:bg-[#151D35] hover:text-[#94A3B8]"
                    onClick={() => setStep((s) => s - 1)}
                  >
                    Back
                  </Button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-[#475569]">Step {step} of 4</span>
                {(step === 1 || step === 2) && (
                  <Button
                    type="button"
                    className="bg-[#4F8EF7] text-white hover:bg-[#3B7EF6]"
                    onClick={handleNext}
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </Button>
                )}
                {step === 3 && (
                  <Button
                    type="button"
                    className="bg-[#4F8EF7] text-white hover:bg-[#3B7EF6]"
                    onClick={handleNext}
                  >
                    Confirm
                  </Button>
                )}
              </div>
            </div>

            <DialogPrimitive.Close
              className="absolute top-3 right-4 z-10 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#4F8EF7] disabled:pointer-events-none [&_svg]:pointer-events-none"
              aria-label="Close"
            >
              <XIcon className="h-4 w-4 text-[#94A3B8]" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
