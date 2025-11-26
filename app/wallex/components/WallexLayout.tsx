import Header from "./Header";
import SubHeader from "./SubHeader";
import { Box, Grid } from "@mui/material";
import WallexSidebar from "./WallexSidebar";
import Chart from "./Chart";
import TradeSidebar from "./TradeSideBar";
import Paper from "@mui/material/Paper";

const WallexLayout = () => {
  return (
    <Box sx={{ height: "100vh" }}>
      <Header />
      <SubHeader />

      <Grid container spacing={1}>
        <Grid size={{ xs: 7 }} sx={{ flex: "1" }}>
          <Chart />
        </Grid>
        <Grid size={{ xs: 3 }}>
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box sx={{ flex: 1, minHeight: "70%" }}>
              <WallexSidebar />
            </Box>

            <Box sx={{ flex: 1, minHeight: 0 }}>
              <TradeSidebar />
            </Box>
          </Box>

          <Paper elevation={3} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default WallexLayout;
