import { Box, Typography } from "@mui/material";

const trades = [
  {
    id: 1,
    tomanPrice: 114,
    usdtPrice: 0.9,
    time: "17:32:03",
  },
  {
    id: 3,
    tomanPrice: 1148,
    usdtPrice: 0.35,
    time: "17:32:07",
  },
  {
    id: 4,
    tomanPrice: 13,
    usdtPrice: 0.45,
    time: "17:32:09",
  },
];

const TradeSidebar = () => {
  return (
    <Box
      sx={{
        mx: 1,
        borderRight: "1px solid #ddd",
        bgcolor: "#fff",
        display: "flex",
        flexDirection: "column",
        border: 1,
        borderColor: "divider",
        height: "100%",
      }}
    >
      <Typography variant="h6">لیست معامله </Typography>
      <Box
        px={2}
        py={1}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          color: "text.secondary",
          fontSize: 12,
        }}
      >
        <Box sx={{ flex: 1 }}>تغییر قیمت TMN</Box>
        <Box sx={{ flex: 1 }}>قیمت مقدارUSTD</Box>
        <Box flex={{ flex: 1 }}>زمان</Box>
      </Box>

      {trades.map((m) => (
        <Box
          key={m.id}
          px={2}
          py={1.5}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #f0f0f0",
          }}
        >
          <Box
            sx={{
              minWidth: 70,
              display: "flex",
              justifyContent: "flex-start",
            }}
          ></Box>

          <Box
            sx={{
              textAlign: "center",
              fontWeight: 500,
              fontSize: 14,
              flex: 1,
            }}
          >
            {m.tomanPrice}
          </Box>

          <Box sx={{ textAlign: "left", flex: 1 }}>{m.usdtPrice}</Box>
          <Box sx={{ textAlign: "right", flex: 1 }}>{m.usdtPrice}</Box>
        </Box>
      ))}
    </Box>
  );
};

export default TradeSidebar;
