import { Box, Grid } from "@mui/material";
import WallexSidebar from "./WallexSidebar";
import TradesSidebar from "./TradesSidebar";

const LeftColumn = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: 1,
      }}
    >
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <WallexSidebar />
      </Box>

      <Box sx={{ flex: 1, minHeight: 0 }}>
        <TradesSidebar />
      </Box>
    </Box>
  );
};

export default LeftColumn;
