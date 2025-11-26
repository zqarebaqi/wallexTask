import { Box, InputBase, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SideBarSearch() {
  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#f5f5f7",
        borderRadius: "999px",
        px: 2,
        py: 0.5,
        display: "flex",
        alignItems: "center",
      }}
    >
      <InputBase
        placeholder="جستجوی بازار ..."
        sx={{
          flex: 1,
          fontSize: 14,
        }}
      />
      <IconButton sx={{ p: 0.5 }}>
        <SearchIcon />
      </IconButton>
    </Box>
  );
}
