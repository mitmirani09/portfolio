// use-toast.ts wrapper around sonner
import { toast as sonnerToast } from "sonner"

type ToastProps = {
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  variant?: "default" | "destructive"
}

export function toast({ title, description, variant, action }: ToastProps) {
  if (variant === "destructive") {
    return sonnerToast.error(title, {
      description,
      action,
    })
  }

  return sonnerToast(title, {
    description,
    action,
  })
}

export function useToast() {
  return {
    toast,
    dismiss: sonnerToast.dismiss,
  }
}

