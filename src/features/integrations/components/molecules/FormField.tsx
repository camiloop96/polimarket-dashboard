import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface FormFieldProps {
  id: string
  label: string
  type?: "text" | "password" | "textarea"
  placeholder?: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  readOnly?: boolean
  rows?: number
}

export function FormField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  readOnly,
  rows,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label} {required && "*"}
      </Label>
      {type === "textarea" ? (
        <Textarea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
          rows={rows}
        />
      ) : (
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
        />
      )}
    </div>
  )
}

