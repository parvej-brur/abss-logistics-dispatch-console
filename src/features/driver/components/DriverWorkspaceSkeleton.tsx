import AltRouteRoundedIcon from "@mui/icons-material/AltRouteRounded";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import TwoWheelerRoundedIcon from "@mui/icons-material/TwoWheelerRounded";
import { Avatar, Box, Paper, Skeleton, Stack, Typography } from "@mui/material";

const metrics = [
  { background: "#edf5ff", border: "#d5e7fa", icon: "#1767b2" },
  { background: "#eaf7f1", border: "#cdeade", icon: "#078268" },
  { background: "#fff7e8", border: "#f2e3c2", icon: "#a66d18" },
];

function RouteContentSkeleton() {
  return (
    <Stack
      spacing={{ xs: 2, md: 2.75 }}
      role="status"
      aria-label="Loading driver route"
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 1.25, md: 1.75 },
        }}
      >
        {metrics.map((metric, index) => (
          <Paper
            key={metric.icon}
            elevation={0}
            sx={{
              minWidth: 0,
              p: { xs: 1.6, sm: 1.8, md: 2 },
              borderRadius: 2.1,
              bgcolor: metric.background,
              border: `0.5px solid ${metric.border}`,
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: index === 1 ? 54 : 48,
                  height: index === 1 ? 54 : 48,
                  flex: "0 0 auto",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  bgcolor: "#fff",
                }}
              >
                <Skeleton
                  variant="circular"
                  width={index === 1 ? 40 : 24}
                  height={index === 1 ? 40 : 24}
                  sx={{ bgcolor: `${metric.icon}22` }}
                />
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Skeleton variant="text" width="58%" height={18} />
                <Skeleton
                  variant="text"
                  width={index === 2 ? "82%" : "34%"}
                  height={32}
                />
                {index === 1 && (
                  <Skeleton
                    variant="rounded"
                    width="72%"
                    height={5}
                    sx={{ mt: 0.5, borderRadius: 3 }}
                  />
                )}
                {index !== 1 && (
                  <Skeleton variant="text" width="72%" height={17} />
                )}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.5, sm: 2.25, lg: 2.75 },
          borderRadius: 2.25,
          bgcolor: "#fff",
          border: "1px solid #e2e9e6",
        }}
      >
        <Stack
          direction="row"
          spacing={1.2}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2.1,
          }}
        >
          <Stack
            direction="row"
            spacing={1.2}
            sx={{ alignItems: "center", minWidth: 0 }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                flex: "0 0 auto",
                display: "grid",
                placeItems: "center",
                borderRadius: 1.4,
                bgcolor: "#e8f4ef",
                color: "#117a64",
              }}
            >
              <AltRouteRoundedIcon fontSize="small" />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h2"
                sx={{
                  color: "#1b3042",
                  fontSize: { xs: "1rem", sm: "1.25rem" },
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.3,
                }}
              >
                My route sequence
              </Typography>
              <Typography
                sx={{
                  mt: 0.2,
                  color: "text.secondary",
                  fontSize: { xs: "0.76rem", sm: "0.82rem" },
                }}
              >
                Drag stops to change the order.
              </Typography>
            </Box>
          </Stack>
          <Skeleton
            variant="rounded"
            width={58}
            height={30}
            sx={{ flex: "0 0 auto", borderRadius: 1.2 }}
          />
        </Stack>

        <Stack
          component="ol"
          spacing={1.25}
          sx={{ listStyle: "none", p: 0, m: 0 }}
        >
          {Array.from({ length: 3 }, (_, index) => (
            <Paper
              key={index}
              component="li"
              elevation={0}
              sx={{
                listStyle: "none",
                overflow: "hidden",
                p: { xs: 1.5, sm: 2 },
                border: "1px solid #e4ebe7",
                borderRadius: 2,
                bgcolor: "#fff",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "40px 36px minmax(0, 1fr)",
                    sm: "44px 36px minmax(0, 1fr) auto",
                  },
                  columnGap: { xs: 0.75, sm: 1.25 },
                  rowGap: 0.75,
                  alignItems: "center",
                }}
              >
                <Skeleton
                  variant="rounded"
                  width={32}
                  height={36}
                  sx={{ justifySelf: "center", borderRadius: 1 }}
                />
                <Box
                  sx={{
                    gridColumn: 2,
                    gridRow: 1,
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    bgcolor: "#e7f4ee",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Skeleton
                    variant="text"
                    width={18}
                    height={22}
                    sx={{ bgcolor: "#b8d8cb" }}
                  />
                </Box>
                <Skeleton
                  variant="text"
                  width="min(270px, 90%)"
                  height={26}
                  sx={{ gridColumn: 3, gridRow: 1 }}
                />
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{
                    gridColumn: { xs: 3, sm: 4 },
                    gridRow: { xs: 2, sm: 1 },
                    justifySelf: { xs: "start", sm: "end" },
                  }}
                >
                  <Skeleton
                    variant="rounded"
                    width={92}
                    height={24}
                    sx={{ borderRadius: 1 }}
                  />
                  <Skeleton
                    variant="rounded"
                    width={62}
                    height={24}
                    sx={{ borderRadius: 1 }}
                  />
                </Stack>
                <Box
                  sx={{
                    gridColumn: { xs: 3, sm: "3 / 5" },
                    gridRow: { xs: 3, sm: 2 },
                    minWidth: 0,
                  }}
                >
                  <Skeleton variant="text" width="42%" height={20} />
                  <Skeleton variant="text" width="76%" height={22} />
                </Box>
              </Box>

              <Box
                sx={{
                  ml: "8px",
                  mt: { xs: 2, sm: 2.25 },
                  overflow: "hidden",
                  border: "1px solid #e5ece8",
                  borderRadius: 1.5,
                }}
              >
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1}
                  sx={{
                    alignItems: { xs: "stretch", sm: "center" },
                    justifyContent: "space-between",
                    p: { xs: 1, sm: 1.1 },
                    bgcolor: "#f7faf8",
                  }}
                >
                  <Skeleton
                    variant="text"
                    width={index === 0 ? 175 : 150}
                    height={22}
                  />
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={0.75}
                    sx={{
                      alignItems: { xs: "stretch", sm: "center" },
                      justifyContent: "flex-end",
                    }}
                  >
                    <Skeleton
                      variant="rounded"
                      width={108}
                      height={40}
                      sx={{ borderRadius: 1.25 }}
                    />
                    <Skeleton
                      variant="rounded"
                      width={118}
                      height={40}
                      sx={{
                        display: { xs: "none", sm: "block" },
                        borderRadius: 1.25,
                      }}
                    />
                    <Skeleton
                      variant="rounded"
                      width={96}
                      height={40}
                      sx={{
                        display: { xs: "none", sm: "block" },
                        borderRadius: 1.25,
                      }}
                    />
                  </Stack>
                </Stack>
              </Box>
            </Paper>
          ))}
        </Stack>

        <Stack
          direction="row"
          spacing={1.25}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            mt: 2,
            pt: 1.5,
            borderTop: "1px solid #e7eeeb",
          }}
        >
          <Skeleton variant="text" width={138} height={24} />
          <Stack direction="row" spacing={0.5}>
            {[1, 2, 3].map((item) => (
              <Skeleton
                key={item}
                variant="rounded"
                width={32}
                height={32}
                sx={{ borderRadius: 1.2 }}
              />
            ))}
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}

export function DriverWorkspaceSkeleton() {
  return <RouteContentSkeleton />;
}

export function DriverWorkspacePageSkeleton() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f6f5", color: "#152b35" }}>
      <Box
        component="aside"
        aria-hidden="true"
        sx={{
          position: { xs: "relative", md: "fixed" },
          inset: { md: "0 auto 0 0" },
          zIndex: 2,
          width: { xs: "100%", md: 232 },
          minHeight: { xs: 72, md: "100vh" },
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          alignItems: "center",
          gap: 2,
          px: { xs: 2, md: 2.25 },
          py: { xs: 1.25, md: 2.5 },
          bgcolor: "#063e40",
          borderRight: { md: "1px solid rgba(213,237,228,0.13)" },
        }}
      >
        <Stack
          direction="row"
          spacing={1.35}
          sx={{
            alignItems: "center",
            flex: { xs: 1, md: "initial" },
            width: { md: "100%" },
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              flex: "0 0 auto",
              display: "grid",
              placeItems: "center",
              borderRadius: 1.5,
              bgcolor: "#0b7168",
              color: "#eafff7",
            }}
          >
            <TwoWheelerRoundedIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box>
            <Typography
              sx={{ fontSize: "0.96rem", fontWeight: 750, color: "#eef8f5" }}
            >
              Driver route
            </Typography>
            <Typography
              sx={{
                color: "rgba(238,248,245,0.68)",
                fontSize: "0.65rem",
                fontWeight: 650,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
              }}
            >
              Workspace
            </Typography>
          </Box>
        </Stack>
        <Stack
          direction={{ xs: "row", md: "column" }}
          spacing={0.6}
          sx={{ width: { xs: "100%", md: "100%" }, mt: { md: 4.5 } }}
        >
          {[
            <HomeOutlinedIcon key="home" fontSize="small" />,
            <LocalShippingOutlinedIcon key="route" fontSize="small" />,
            <LogoutRoundedIcon key="logout" fontSize="small" />,
          ].map((icon, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={1.2}
              sx={{
                minHeight: 44,
                flex: { xs: 1, md: "initial" },
                px: 1.4,
                alignItems: "center",
                color: index === 0 ? "#f4fffc" : "rgba(238,248,245,0.8)",
                bgcolor: index === 0 ? "#07876c" : "transparent",
                borderRadius: 1.7,
              }}
            >
              {icon}
              <Skeleton
                variant="text"
                width={index === 2 ? 72 : index === 3 ? 54 : 78}
                height={22}
                sx={{ bgcolor: "rgba(238,248,245,0.22)" }}
              />
            </Stack>
          ))}
        </Stack>
      </Box>

      <Box
        component="main"
        sx={{ minWidth: 0, ml: { md: "232px" }, minHeight: "100vh" }}
      >
        <Box
          component="header"
          sx={{
            minHeight: { xs: 78, sm: 92 },
            px: { xs: 2, sm: 3.5, lg: 5 },
            py: { xs: 1.5, sm: 2 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            bgcolor: "#fff",
            borderBottom: "1px solid #e4eae7",
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width={250} height={30} />
            <Skeleton variant="text" width={320} height={22} />
          </Box>
          <Stack direction="row" spacing={1.3} sx={{ alignItems: "center" }}>
            <Skeleton
              variant="text"
              width={150}
              height={30}
              sx={{ display: { xs: "none", sm: "block" } }}
            />
            <Avatar
              sx={{
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
                bgcolor: "#dceee8",
              }}
            >
              <PersonRoundedIcon sx={{ color: "#075b51" }} />
            </Avatar>
          </Stack>
        </Box>

        <Box
          sx={{
            width: "100%",
            maxWidth: 1440,
            mx: "auto",
            px: { xs: 2, sm: 3, lg: 4.5 },
            pt: { xs: 1.25, sm: 2, lg: 2.5 },
            pb: { xs: 2, sm: 3, lg: 4.5 },
          }}
        >
          <Paper
            elevation={0}
            sx={{
              width: "fit-content",
              maxWidth: "100%",
              mb: { xs: 2, md: 2.5 },
              px: { xs: 1.25, sm: 1.5 },
              py: { xs: 1, sm: 1.15 },
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: 1.1,
              bgcolor: "#eef5fa",
              border: "1px solid #d8e5ed",
              borderRadius: 1.5,
            }}
          >
            <Skeleton variant="circular" width={19} height={19} />
            <Skeleton variant="text" width="min(620px, 85%)" height={22} />
          </Paper>
          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: { xs: 2, md: 2.75 },
            }}
          >
            <Typography
              component="h1"
              sx={{
                color: "#193a3c",
                fontSize: { xs: "1.25rem", sm: "1.75rem" },
                fontWeight: 680,
                letterSpacing: "-0.035em",
              }}
            >
              Today’s route
            </Typography>
            <Stack
              direction="row"
              spacing={0.8}
              sx={{ alignItems: "center", color: "#62746e" }}
            >
              <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
              <Skeleton variant="text" width={100} height={22} />
            </Stack>
          </Stack>
          <RouteContentSkeleton />
        </Box>
      </Box>
    </Box>
  );
}
