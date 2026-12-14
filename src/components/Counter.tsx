import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import {
  Add,
  Remove,
  RestartAlt,
  Bolt,
  TrendingUp,
  TrendingDown,
  RemoveCircleOutlined,
} from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../app/hook";
import {
  decrement,
  increment,
  incrementByFive,
  reset,
} from "../features/counter/counterSlice";

const Counter = () => {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  const getStatus = () => {
    if (count > 0) return "Positive Value";
    if (count < 0) return "Negative Value";
    return "Zero Value";
  };

  const getStatusColor = () => {
    if (count > 0) return "success";
    if (count < 0) return "error";
    return "default";
  };

  const getStatusIcon = () => {
    if (count > 0) return <TrendingUp />;
    if (count < 0) return <TrendingDown />;
    return <RemoveCircleOutlined />;
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#080d1a",
        color: "white",
        py: { xs: 5, md: 9 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        {/* Header */}
        <Stack spacing={2} sx={{ alignItems: "center", mb: 5 }}>
          <Chip
            icon={<Bolt sx={{ color: "#a78bfa !important" }} />}
            label="Redux Toolkit + TypeScript"
            sx={{
              bgcolor: "rgba(99,102,241,0.15)",
              color: "#c4b5fd",
              border: "1px solid rgba(129,140,248,0.25)",
              fontWeight: 600,
            }}
          />

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              textAlign: "center",
              background: "linear-gradient(90deg,#818cf8,#c084fc,#f0abfc)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Redux Counter
          </Typography>

          <Typography sx={{ color: "grey.500", textAlign: "center" }}>
            Learn state management through interactive actions.
          </Typography>
        </Stack>

        {/* Counter Card */}
        <Card
          sx={{
            bgcolor: "#111827",
            color: "white",
            border: "1px solid #273449",
            borderRadius: 4,
            boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            {/* Card Header */}
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                mb: 4,
              }}
            >
              <Box>
                <Typography variant="caption" sx={{ color: "grey.500" }}>
                  CURRENT STATE
                </Typography>

                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Counter Value
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 3,
                  bgcolor: "rgba(99,102,241,0.15)",
                  color: "#818cf8",
                }}
              >
                <Bolt fontSize="large" />
              </Box>
            </Stack>

            {/* Counter Display */}
            <Box
              sx={{
                bgcolor: "#080d1a",
                border: "1px solid #273449",
                borderRadius: 4,
                py: 6,
                textAlign: "center",
              }}
            >
              <Typography
                variant="overline"
                sx={{ color: "grey.500", letterSpacing: 4 }}
              >
                TOTAL COUNT
              </Typography>

              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  my: 2,
                  fontSize: { xs: "4.5rem", sm: "6rem" },
                  background: "linear-gradient(90deg,#818cf8,#c084fc)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {count}
              </Typography>

              <Chip
                icon={getStatusIcon()}
                label={getStatus()}
                color={getStatusColor()}
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Box>

            {/* Main Actions */}
            <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<Add />}
                onClick={() => dispatch(increment())}
                sx={{
                  py: 2,
                  bgcolor: "#4f46e5",
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#4338ca" },
                }}
              >
                Increment
              </Button>

              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<Remove />}
                onClick={() => dispatch(decrement())}
                sx={{
                  py: 2,
                  bgcolor: "#334155",
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#475569" },
                }}
              >
                Decrement
              </Button>
            </Stack>

            {/* Secondary Actions */}
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Add />}
                onClick={() => dispatch(incrementByFive(5))}
                sx={{
                  py: 1.5,
                  color: "#c084fc",
                  borderColor: "#9333ea",
                  "&:hover": {
                    borderColor: "#c084fc",
                    bgcolor: "rgba(147,51,234,0.1)",
                  },
                }}
              >
                Increase by 5
              </Button>

              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<RestartAlt />}
                onClick={() => dispatch(reset())}
                sx={{ py: 1.5 }}
              >
                Reset
              </Button>
            </Stack>

            <Divider sx={{ my: 4, borderColor: "#273449" }} />

            {/* Footer */}
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="caption" sx={{ color: "grey.500" }}>
                Powered by Redux Toolkit
              </Typography>

              <Chip
                size="small"
                color="success"
                label="State synchronized"
                variant="outlined"
              />
            </Stack>
          </CardContent>
        </Card>

        {/* Learning Information */}
        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          {["Dispatch", "Reducer", "Store"].map((item, index) => (
            <Card
              key={item}
              sx={{
                flex: 1,
                bgcolor: "#111827",
                border: "1px solid #273449",
                borderRadius: 3,
                textAlign: "center",
              }}
            >
              <CardContent sx={{ p: 2 }}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, color: "#a78bfa" }}
                >
                  0{index + 1}
                </Typography>

                <Typography variant="caption" sx={{ color: "grey.400" }}>
                  {item}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default Counter;
