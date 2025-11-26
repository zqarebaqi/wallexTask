import React from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

const SideBarFilter = () => {
  const [alignment, setAlignment] = React.useState("classic");

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string,
  ) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      fullWidth
      color="primary"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="Platform"
      sx={{ borderRadius: "10px" }}
    >
      <ToggleButton
        value="all"
        sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}
      >
        همه
      </ToggleButton>
      <ToggleButton
        value="toman"
        sx={{ display: "inline-flex", alignItems: "center", gap: 2 }}
      >
        تومان
      </ToggleButton>
      <ToggleButton
        value="teter"
        sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}
      >
        تتر
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default SideBarFilter;
