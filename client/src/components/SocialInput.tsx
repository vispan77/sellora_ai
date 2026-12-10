import { Input } from "./ui/input";
import { Label } from "./ui/label";

function SocialInput({
    id,
    label,
    icon,
    value,
    onChange,
}: {
    id: string;
    label: string;
    icon: React.ReactNode;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <div className="space-y-1.5">
            <Label htmlFor={id}>{label}</Label>

            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {icon}
                </span>

                <Input
                    id={id}
                    value={value}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    className="pl-9"
                />
            </div>
        </div>
    );
}

export default SocialInput;