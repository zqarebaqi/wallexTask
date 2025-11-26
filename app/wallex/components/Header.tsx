// Navbar.tsx
import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import Image from "next/image";

const Header: React.FC = () => {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        px: { xs: 1.5, md: 4 },
      }}
    >
      <Toolbar
        sx={{
          minHeight: 64,
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Image src="/wallex.svg" width={100} height={100}  alt="image of W icon for Wallex"/>
        </Box>

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "space-between",
            gap: 1.5,
          }}
        >
          <Button color="inherit">معامله</Button>

          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ whiteSpace: "nowrap" }}
          >
            خرید ارز دیجیتال
          </Button>

          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ whiteSpace: "nowrap" }}
          >
            قیمت ارز دیجیتال
          </Button>

          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ whiteSpace: "nowrap" }}
          >
            اعتبار
          </Button>

          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ whiteSpace: "nowrap" }}
          >
            طلا
          </Button>

          <Button
            color="inherit"
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ whiteSpace: "nowrap" }}
          >
            سایر
          </Button>

          <Button
            variant="outlined"
            sx={{
              borderColor: "success.light",
              color: "success.main",
              bgcolor: "success.light",
              bgcolorOpacity: 0.06,
              whiteSpace: "nowrap",
              "&:hover": {
                borderColor: "success.main",
                bgcolor: "success.light",
              },
            }}
          >
            کمپین پامپ
          </Button>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {/* <Switch size="small" /> */}

          <IconButton>
            <SmartphoneIcon />
          </IconButton>

          <Button
            variant="contained"
            sx={{
              bgcolor: "grey.900",
              "&:hover": { bgcolor: "grey.800" },
              borderRadius: 2,
              px: 3,
              whiteSpace: "nowrap",
            }}
          >
            ورود یا ثبت‌نام
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
