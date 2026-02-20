import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { cn } from "@/lib/utils";

function InputField({
  name,
  label,
  placeholder,
  type = "text",
  value,
  disabled,
  error,
  validation,
  register,
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="form-label">
        {label}
      </Label>
      <Input
        id={name}
        placeholder={placeholder}
        type={type}
        value={value}
        disabled={disabled}
        {...register(name, validation)}
        className={cn("form-input", {
          "opacity-50 cursor-not-allowed": disabled,
        })}
      />
      {error && <p className="text-red-500 text-sm"> {error.message}</p>}
    </div>
  );
}

export default InputField;
