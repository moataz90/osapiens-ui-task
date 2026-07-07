import {
  Grow,
  Box,
  Theme,
  Toolbar,
  Typography,
  FormControl,
  MenuItem,
  Select
} from "@mui/material";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import { SelectChangeEvent } from "@mui/material/Select";
import { styled, useTheme } from "@mui/material/styles";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { User } from "../../api/services/User/store";
import AvatarMenu from "../AvatarMenu";

interface AppBarProps extends MuiAppBarProps {
  theme?: Theme;
}

interface AppHeaderProps {
  user: User;
  pageTitle: string;
}

const typoStyle = {
  display: "flex",
  alignContent: "center",
  justifyContent: "center",
  lineHeight: 1
};

const AppBar = styled(MuiAppBar)<AppBarProps>(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: theme.palette.common.black,
  color: theme.palette.common.white,
  height: theme.tokens.header.height
}));

const AppHeader = React.forwardRef((props: AppHeaderProps, ref) => {
  const { user, pageTitle } = props;
  const { t, i18n } = useTranslation("app");
  const theme = useTheme();
  const currentLanguage = (i18n.resolvedLanguage || i18n.language || "en")
    .split("-")[0]
    .toLowerCase();

  const totalSeconds = 60 * 60;
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const countdownMinutes = `${Math.floor(remainingSeconds / 60)}`.padStart(
    2,
    "0"
  );
  const countdownSeconds = `${remainingSeconds % 60}`.padStart(2, "0");

  useEffect(() => {
    const countdownEnd = Date.now() + totalSeconds * 1000;

    const updateCountdown = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((countdownEnd - Date.now()) / 1000)
      );
      setRemainingSeconds(secondsLeft);
    };

    updateCountdown();
    const timerId = window.setInterval(updateCountdown, 1000);

    // Prevent duplicate timers in StrictMode and state updates after unmount.
    return () => {
      window.clearInterval(timerId);
    };
  }, [totalSeconds]);

  const handleLanguageChange = (event: SelectChangeEvent<string>) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <AppBar ref={ref} position="fixed" sx={{ width: "100vw" }}>
      <Toolbar sx={{ background: "#08140C 0% 0% no-repeat padding-box" }}>
        <Box sx={{ width: "100%", flexDirection: "row", display: "flex" }}>
          <Box>
            <Typography variant="h6" component="div" color="primary">
              {countdownMinutes}:{countdownSeconds}
            </Typography>
          </Box>
          <Box sx={{ width: 20, height: 20, flex: 1 }} />
          <Box sx={{ flex: 2 }}>
            <Typography
              sx={{
                ...typoStyle,
                color: theme.palette.primary.main,
                mb: theme.spacing(0.5)
              }}
              variant="h6"
              component="div"
            >
              {t("appTitle").toLocaleUpperCase()}
            </Typography>
            <Typography
              sx={{ ...typoStyle }}
              variant="overline"
              component="div"
              noWrap
            >
              {pageTitle.toLocaleUpperCase()}
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              justifyContent: "flex-end",
              display: "flex",
              alignItems: "center",
              gap: 1
            }}
          >
            <FormControl size="small" variant="standard">
              <Select
                value={currentLanguage}
                onChange={handleLanguageChange}
                disableUnderline
                sx={{
                  color: theme.palette.common.white,
                  minWidth: 64,
                  textAlign: "right",
                  ".MuiSelect-icon": {
                    color: theme.palette.common.white
                  }
                }}
              >
                <MenuItem value="en">EN</MenuItem>
                <MenuItem value="de">DE</MenuItem>
              </Select>
            </FormControl>
            {user && user.eMail && (
              <Grow in={Boolean(user && user.eMail)}>
                <Box>
                  <AvatarMenu user={user} />
                </Box>
              </Grow>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
});

export default AppHeader;
