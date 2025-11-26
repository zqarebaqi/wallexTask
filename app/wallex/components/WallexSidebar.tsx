// "use client";

// import * as React from "react";
// import { Box, Tab, Tabs } from "@mui/material";
// import SideBarSearch from "./SideBarSearch";
// import SideBarFilter from "./SideBarFilter";

// const markets = [
//   {
//     id: 1,
//     symbol: "BTC",
//     nameFa: "بیت کوین",
//     pair: "BTC / TMN",
//     price: 10059588193,
//     changePercent: 1.55,
//   },
//   {
//     id: 2,
//     symbol: "TNSR",
//     nameFa: "تنسور",
//     pair: "TNSR / TMN",
//     price: 15999,
//     changePercent: -5.33,
//   },
//   {
//     id: 3,
//     symbol: "USDT",
//     nameFa: "تتر",
//     pair: "USDT / TMN",
//     price: 114678,
//     changePercent: -0.32,
//   },
//   {
//     id: 4,
//     symbol: "PUMP",
//     nameFa: "پامپ فان",
//     pair: "PUMP / TMN",
//     price: 317,
//     changePercent: 6.78,
//   },
//   {
//     id: 5,
//     symbol: "ETH",
//     nameFa: "اتریوم",
//     pair: "ETH / TMN",
//     price: 334936345,
//     changePercent: 3.63,
//   },
//   {
//     id: 6,
//     symbol: "XRP",
//     nameFa: "ریپل",
//     pair: "XRP / TMN",
//     price: 253966,
//     changePercent: 6.67,
//   },
//   {
//     id: 7,
//     symbol: "PEPE",
//     nameFa: "په‌په",
//     pair: "PEPE / TMN",
//     price: 0.0519,
//     changePercent: 5.75,
//   },
// ];

// const WallexSidebar = () => {
//   const [value, setValue] = React.useState(0);

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };

//   return (
//     <Box
//       sx={{
//         mx: 1,
//         borderRight: "1px solid #ddd",
//         bgcolor: "#fff",
//         display: "flex",
//         flexDirection: "column",
//         border: 1,
//         borderColor: "divider",
//         height: "calc(100vh - 280px)",
//       }}
//     >
//       <Box
//         sx={{
//           display: "flex",
//           borderBottom: 1,
//           borderColor: "divider",
//         }}
//       >
//         <Tabs
//           sx={{ width: "100%" }}
//           value={value}
//           onChange={handleChange}
//           aria-label="basic tabs example"
//         >
//           <Tab label="اسپات" value={0} sx={{ width: "50%" }} />

//           <Tab label="تعهدی" value={1} sx={{ width: "50%" }} />
//         </Tabs>
//         {/* <CustomTabPanel value={value} index={0}>
//           Item One
//         </CustomTabPanel>
//         <CustomTabPanel value={value} index={1}>
//           Item Two
//         </CustomTabPanel> */}
//       </Box>

//       <Box my={1} mx={1}>
//         <SideBarSearch />
//         <Box py={1} sx={{ width: "100%" }}>
//           <SideBarFilter />
//         </Box>
//       </Box>

//     </Box>
//   );
// };

// export default WallexSidebar;

"use client";

import * as React from "react";
import { Box, Tab, Tabs } from "@mui/material";
import SideBarSearch from "./SideBarSearch";
import SideBarFilter from "./SideBarFilter";

const markets = [
  {
    id: 1,
    symbol: "BTC",
    nameFa: "بیت کوین",
    pair: "BTC / TMN",
    price: 10059588193,
    changePercent: 1.55,
  },
  {
    id: 2,
    symbol: "TNSR",
    nameFa: "تنسور",
    pair: "TNSR / TMN",
    price: 15999,
    changePercent: -5.33,
  },
  {
    id: 3,
    symbol: "USDT",
    nameFa: "تتر",
    pair: "USDT / TMN",
    price: 114678,
    changePercent: -0.32,
  },
  {
    id: 4,
    symbol: "PUMP",
    nameFa: "پامپ فان",
    pair: "PUMP / TMN",
    price: 317,
    changePercent: 6.78,
  },
  {
    id: 5,
    symbol: "ETH",
    nameFa: "اتریوم",
    pair: "ETH / TMN",
    price: 334936345,
    changePercent: 3.63,
  },
  {
    id: 6,
    symbol: "XRP",
    nameFa: "ریپل",
    pair: "XRP / TMN",
    price: 253966,
    changePercent: 6.67,
  },
  {
    id: 7,
    symbol: "PEPE",
    nameFa: "په‌په",
    pair: "PEPE / TMN",
    price: 0.0519,
    changePercent: 5.75,
  },
];

const WallexSidebar = () => {
  const [tab, setTab] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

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
        overflow: "auto",
      }}
    >
      <Tabs
        sx={{ width: "100%" }}
        value={tab}
        onChange={handleChange}
        aria-label="market type tabs"
      >
        <Tab label="اسپات" value={0} sx={{ width: "50%" }} />
        <Tab label="تعهدی" value={1} sx={{ width: "50%" }} />
      </Tabs>

      <Box my={1} mx={1}>
        <SideBarSearch />
        <Box py={1} sx={{ width: "100%" }}>
          <SideBarFilter />
        </Box>
      </Box>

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
        <Box>تغییر ۲۴h</Box>
        <Box>قیمت واحد</Box>
        <Box>بازار</Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {markets.map((m) => (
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
            >
              <Box
                sx={{
                  bgcolor: m.changePercent >= 0 ? "#E5F7EE" : "#FDEBEC",
                  color: m.changePercent >= 0 ? "#1FA46A" : "#E53935",
                  borderRadius: "999px",
                  px: 1.5,
                  py: 0.4,
                  fontSize: 12,
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                {m.changePercent > 0 ? "+" : ""}
                {m.changePercent.toFixed(2)}%
              </Box>
            </Box>

            <Box
              sx={{
                textAlign: "center",
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              {m.price.toLocaleString("fa-IR")}
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Box sx={{ fontWeight: 700, fontSize: 14 }}>{m.symbol} / TMN</Box>
              <Box sx={{ fontSize: 12, color: "text.secondary" }}>
                {m.nameFa} / تومان
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default WallexSidebar;
