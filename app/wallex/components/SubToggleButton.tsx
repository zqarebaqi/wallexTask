"use client";

import * as React from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import WebAssetIcon from "@mui/icons-material/WebAsset";
import SmartScreenIcon from "@mui/icons-material/SmartScreen";
export default function SubToggleButton() {
  const [alignment, setAlignment] = React.useState("classic");

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      color="primary"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="Platform"
      sx={{ borderRadius: "10px" }}
    >
      <ToggleButton
        value="classic"
        sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}
      >
        <WebAssetIcon />
        کلاسیک
      </ToggleButton>
      <ToggleButton value="pro" sx={{display:"inline-flex",alignItems:"center",gap:1}}>
        <SmartScreenIcon />
        حرفه ای
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
