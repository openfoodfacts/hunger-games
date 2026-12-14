import TextField from "@mui/material/TextField";
import type { SxProps, Theme } from "@mui/material/styles";

import LabelFilter from "./QuestionFilter/LabelFilter";
import TaxonomyAutoSelect from "./TaxonomyAutoSelect";

const LABEL_FILTER_TYPES = ["label", "category", "packaging"];

interface LogoValueInputProps {
  type?: string | null;
  value?: string | null;
  onChange: (value: string) => void;
  label?: string;
  size?: "small" | "medium";
  fullWidth?: boolean;
  error?: boolean;
  helperText?: string;
  sx?: SxProps<Theme>;
}

/**
 * Renders a type-aware value input for logo search and annotation forms.
 * Uses taxonomy autocomplete for label/category/packaging/brand, and a plain
 * text field for other logo types.
 */
export default function LogoValueInput({
  type,
  value,
  onChange,
  label,
  size = "small",
  fullWidth,
  error,
  helperText,
  sx,
}: LogoValueInputProps) {
  const safeValue = value ?? "";

  if (type && LABEL_FILTER_TYPES.includes(type)) {
    return (
      <LabelFilter
        showKey
        fullWidth={fullWidth}
        value={safeValue}
        onChange={onChange}
        insightType={type}
        label={label}
        size={size}
        error={error}
        helperText={helperText}
        sx={sx}
      />
    );
  }

  if (type === "brand") {
    return (
      <TaxonomyAutoSelect
        taxonomy="brand"
        value={safeValue}
        onChange={(newValue) => onChange(newValue)}
        showKey
        fullWidth={fullWidth}
        size={size}
        label={label}
        error={error}
        helperText={helperText}
        sx={sx}
      />
    );
  }

  return (
    <TextField
      fullWidth={fullWidth}
      value={safeValue}
      onChange={(event) => onChange(event.target.value)}
      label={label}
      size={size}
      error={error}
      helperText={helperText}
      sx={sx}
    />
  );
}
