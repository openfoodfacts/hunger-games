import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router";

type BackNavigationProps = {
  fallbackTo?: string;
  label?: string;
};

export default function BackNavigation({
  fallbackTo = "/",
  label,
}: BackNavigationProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/") {
    return null;
  }

  const buttonLabel = label ?? t("menu.back", { defaultValue: "Back" });

  const handleBack = () => {
    if (location.key !== "default") {
      void navigate(-1);
      return;
    }
    void navigate(fallbackTo);
  };

  return (
    <Box
      component="nav"
      aria-label={buttonLabel}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Container maxWidth={false}>
        <Box sx={{ py: 0.5, px: { xs: 0.5, lg: 0 } }}>
          <Button
            size="small"
            color="inherit"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ textTransform: "none", fontWeight: 600 }}
          >
            {buttonLabel}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
