import { toast } from "sonner";
import { Bot, CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

export const toastSuccess = (message: string, description?: string) =>
  toast.success(message, {
    description,
    icon: <CheckCircle size={16} className="text-green-500" />,
  });

export const toastError = (message: string, description?: string) =>
  toast.error(message, {
    description,
    icon: <XCircle size={16} className="text-red-500" />,
  });

export const toastWarning = (message: string, description?: string) =>
  toast.warning(message, {
    description,
    icon: <AlertTriangle size={16} className="text-yellow-500" />,
  });

export const toastInfo = (message: string, description?: string) =>
  toast.info(message, {
    description,
    icon: <Info size={16} className="text-blue-400" />,
  });

export const toastAgent = (agentName: string, action: string) =>
  toast(action, {
    description: `Agent: ${agentName}`,
    icon: <Bot size={16} className="text-[#4F8EF7]" />,
    style: {
      background: "#0F1629",
      border: "1px solid #1E3A6E",
      color: "#F8FAFC",
    },
  });
