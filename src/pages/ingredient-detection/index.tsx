import { Suspense } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import { Box, TextField, MenuItem } from "@mui/material";

import { RobotoffIngredientDetection } from "../../components/OffWebcomponents";
import Loader from "../../components/Loader";

export default function IngredientDetection() {
  const [params, setParams] = useSearchParams();
  const { t } = useTranslation();
  const campaign = params.get("campaign")?.trim() || "";
  const options = new Set(["llm"]);
  if (campaign) options.add(campaign);

  return (
    <Suspense fallback={<Loader />}>
      <Box
        sx={{
          p: 4,
          flexDirection: "column",
          gap: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TextField
          select
          size="small"
          sx={{ minWidth: 220 }}
          label={t("questions.filters.long_label.campaign")}
          value={campaign}
          onChange={(event) => {
            const next = new URLSearchParams(params);
            if (event.target.value) next.set("campaign", event.target.value);
            else next.delete("campaign");
            setParams(next);
          }}
        >
          <MenuItem value="">{t("insights.all")}</MenuItem>
          {Array.from(options, (value) => (
            <MenuItem key={value} value={value}>
              {value}
            </MenuItem>
          ))}
        </TextField>
        <RobotoffIngredientDetection campaigns={campaign || undefined} />
      </Box>
    </Suspense>
  );
}
