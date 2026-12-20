import * as React from "react";

import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";

import { useTranslation } from "react-i18next";

import { TYPE_WITHOUT_VALUE } from "../const";
import { logoTypeOptions } from "./logoTypeOptions";
import LogoValueInput from "./LogoValueInput";

const isValidAnnotation = ({ type, value }) => {
  if (type?.length === 0) return false;
  if (!value && !TYPE_WITHOUT_VALUE.includes(type)) return false;
  return true;
};

const getFormattedValues = ({ type, value }) => {
  if (!isValidAnnotation({ type, value })) return null;

  let formattedValue = value?.toLowerCase().trim();
  if (TYPE_WITHOUT_VALUE.includes(type)) {
    formattedValue = "";
  }
  return { type, value: formattedValue };
};

const useLogoForm = (value, type, request) => {
  const [isSending, setIsSending] = React.useState(false);
  const [draft, setDraft] = React.useState({
    sourceValue: value,
    sourceType: type,
    value,
    type,
  });
  const isCurrentDraft =
    draft.sourceValue === value && draft.sourceType === type;
  const innerValue = isCurrentDraft ? draft.value : value;
  const innerType = isCurrentDraft ? draft.type : type;

  const updateDraft = (changes) => {
    setDraft({
      sourceValue: value,
      sourceType: type,
      value: innerValue,
      type: innerType,
      ...changes,
    });
  };

  const send = React.useCallback(async () => {
    setIsSending(true);
    await request(getFormattedValues({ type: innerType, value: innerValue }));
    setIsSending(false);
  }, [request, innerType, innerValue]);

  const isDifferent =
    innerType !== type ||
    (!TYPE_WITHOUT_VALUE.includes(innerType) &&
      (innerValue !== null
        ? innerValue.toLowerCase() !== value?.toLowerCase()
        : innerValue !== value));

  const isValid = isValidAnnotation({
    type: innerType || "",
    value: innerValue,
  });

  const typeControl = {
    value: innerType,
    onChange: (event) => updateDraft({ type: event.target.value }),
  };
  const valueControl = {
    type: innerType,
    value: innerValue,
    onChange: (newValue) => updateDraft({ value: newValue }),
  };

  return {
    isSending,
    send,
    isDifferent,
    isValid,
    typeControl,
    valueControl,
  };
};

const LogoForm = (props) => {
  const { value, type, updateMode, request, isLoading, ...other } = props;
  const { t } = useTranslation();

  const { isSending, send, isDifferent, isValid, typeControl, valueControl } =
    useLogoForm(value, type, request);

  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={{ xs: 1, sm: 2, md: 4 }}
      {...other}
    >
      <TextField
        {...typeControl}
        select
        label={t("logos.type")}
        sx={{ minWidth: { xs: "80%", sm: 350 } }}
        size="small"
      >
        {logoTypeOptions.map(({ value, labelKey }) => (
          <MenuItem key={labelKey} value={value}>
            {t(labelKey)}
          </MenuItem>
        ))}
      </TextField>
      <LogoValueInput
        {...valueControl}
        label={t("logos.value")}
        size="small"
        sx={{ minWidth: { xs: "80%", sm: 350 } }}
      />
      <Button
        onClick={send}
        loading={isSending}
        disabled={isLoading || !isValid || (updateMode && !isDifferent)}
        variant="contained"
        color="primary"
      >
        {t("logos.update")}
      </Button>
    </Stack>
  );
};
export default LogoForm;
