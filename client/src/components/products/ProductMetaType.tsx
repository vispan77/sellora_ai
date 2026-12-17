import { AppWindow, BookOpen, Code2, GraduationCap, LayoutGrid, LayoutTemplate, Package, Sparkles, type LucideIcon } from "lucide-react";
import type { ProductType } from "./types";
import courseThumb from "../../assets/courses.png";
import sourceCodeThumb from "../../assets/sourcecode.png";
import ebookThumb from "../../assets/ebook.png";
import uiKitThumb from "../../assets/uikit.png";
import templateThumb from "../../assets/template.png";
import aiPromptThumb from "../../assets/aiprompt.png";
import softwareThumb from "../../assets/software.png";
import otherThumb from "../../assets/other.png";

interface ProductTypeMeta {
    label: string;
    icon: LucideIcon;
    className: string;
    thumbnail: string;
}

export const PRODUCT_TYPE_META: Record<ProductType, ProductTypeMeta> = {
    course: {
        label: "Course",
        icon: GraduationCap,
        className: "bg-amber-50 text-amber-600",
        thumbnail: courseThumb,
    },
    "source-code": {
        label: "Source Code",
        icon: Code2,
        className: "bg-slate-100 text-slate-600",
        thumbnail: sourceCodeThumb,
    },
    ebook: {
        label: "Ebook",
        icon: BookOpen,
        className: "bg-blue-50 text-blue-600",
        thumbnail: ebookThumb,
    },
    "ui-kit": {
        label: "UI Kit",
        icon: LayoutGrid,
        className: "bg-purple-50 text-purple-600",
        thumbnail: uiKitThumb,
    },
    template: {
        label: "Template",
        icon: LayoutTemplate,
        className: "bg-teal-50 text-teal-600",
        thumbnail: templateThumb,
    },
    "ai-prompt": {
        label: "AI Prompt",
        icon: Sparkles,
        className: "bg-pink-50 text-pink-600",
        thumbnail: aiPromptThumb,
    },
    software: {
        label: "Software",
        icon: AppWindow,
        className: "bg-indigo-50 text-indigo-600",
        thumbnail: softwareThumb,
    },
    other: {
        label: "Other",
        icon: Package,
        className: "bg-gray-100 text-gray-600",
        thumbnail: otherThumb,
    },
};