import { cn } from "@/lib/utils"
import { CheckCircle, AlertCircle, X } from "lucide-react"

interface ToastProps {
  message: string
  type?: "success" | "error"
  onClose: () => void
  className?: string
}

export function Toast({ message, type = "success", onClose, className }: ToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-slide-up">
      <div
        className={cn(
          "flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-white min-w-[280px] max-w-sm",
          type === "success" ? "bg-green-600" : "bg-red-500",
          className
        )}
        role="alert"
        aria-live="assertive"
      >
        {type === "success" ? (
          <CheckCircle size={20} className="shrink-0" />
        ) : (
          <AlertCircle size={20} className="shrink-0" />
        )}
        <p className="text-sm font-medium flex-1">{message}</p>
        <button
          onClick={onClose}
          className="shrink-0 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Fechar notificação"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
