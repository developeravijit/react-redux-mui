import { useState } from "react";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Person,
  PersonAdd,
  Edit,
  Email,
  ManageAccounts,
  DeleteOutlineOutlined,
} from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../app/hook";

import {
  clearUser,
  setUser,
  updateEmail,
  updateUserName,
} from "../features/user/userSlice";

const User = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.user.user);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSetUser = () => {
    if (!name.trim() || !email.trim()) return;

    dispatch(
      setUser({
        name: name.trim(),
        email: email.trim(),
      }),
    );

    setName("");
    setEmail("");
  };

  const handleUpdateName = () => {
    if (!name.trim()) return;

    dispatch(updateUserName(name.trim()));
    setName("");
  };

  const handleUpdateEmail = () => {
    if (!email.trim()) return;

    dispatch(updateEmail(email.trim()));
    setEmail("");
  };

  const handleClearUser = () => {
    dispatch(clearUser());
    setName("");
    setEmail("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#080d1a",
        color: "white",
        py: { xs: 5, md: 8 },
      }}
    >
      <Container maxWidth="sm">
        {/* Header */}
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <ManageAccounts sx={{ fontSize: 35, color: "#818cf8" }} />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                background: "linear-gradient(90deg,#818cf8,#c084fc)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              User Management
            </Typography>
          </Stack>

          <Typography color="grey.500">
            Manage user information with Redux Toolkit.
          </Typography>
        </Stack>

        {/* Main Card */}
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
            {user ? (
              <>
                {/* User Profile */}
                <Paper
                  elevation={0}
                  sx={{
                    bgcolor: "#080d1a",
                    border: "1px solid #273449",
                    borderRadius: 3,
                    p: 3,
                    mb: 4,
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                  >
                    <Avatar
                      sx={{
                        width: 65,
                        height: 65,
                        fontSize: 26,
                        fontWeight: 700,
                        background: "linear-gradient(135deg,#6366f1,#9333ea)",
                      }}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </Avatar>

                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ color: "white", fontWeight: 700 }}
                      >
                        {user.name}
                      </Typography>

                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ alignItems: "center" }}
                      >
                        <Email sx={{ fontSize: 15, color: "white" }} />

                        <Typography variant="body2" sx={{ color: "white" }}>
                          {user.email}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>

                  <Alert
                    severity="success"
                    sx={{
                      mt: 3,
                      bgcolor: "rgba(34,197,94,0.08)",
                      color: "#86efac",
                      "& .MuiAlert-icon": { color: "#4ade80" },
                    }}
                  >
                    User is successfully stored in Redux.
                  </Alert>
                </Paper>

                {/* Update Name */}
                <Stack spacing={2} sx={{ mb: 4 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <Edit sx={{ color: "#818cf8" }} />

                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Update Username
                    </Typography>
                  </Stack>

                  <TextField
                    fullWidth
                    label="New Username"
                    placeholder="Enter new username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    variant="outlined"
                    sx={{
                      "& .MuiInputBase-root": { color: "white" },
                      "& .MuiOutlinedInput-root fieldset": {
                        borderColor: "#475569",
                      },
                      "& .MuiInputLabel-root": { color: "#ffffff" },
                    }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={handleUpdateName}
                    sx={{
                      py: 1.5,
                      bgcolor: "#4f46e5",
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#4338ca" },
                    }}
                  >
                    Update Username
                  </Button>
                </Stack>

                <Divider sx={{ borderColor: "#273449", mb: 4 }} />

                {/* Update Email */}
                <Stack spacing={2} sx={{ mb: 4 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <Email sx={{ color: "#c084fc" }} />

                    <Typography variant="\1" sx={{ fontWeight: 700 }}>
                      Update Email
                    </Typography>
                  </Stack>

                  <TextField
                    fullWidth
                    type="email"
                    label="New Email"
                    placeholder="Enter new email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{
                      "& .MuiInputBase-root": { color: "white" },
                      "& .MuiOutlinedInput-root fieldset": {
                        borderColor: "#475569",
                      },
                      "& .MuiInputLabel-root": { color: "#94a3b8" },
                    }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<Email />}
                    onClick={handleUpdateEmail}
                    sx={{
                      py: 1.5,
                      bgcolor: "#9333ea",
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#7e22ce" },
                    }}
                  >
                    Update Email
                  </Button>
                </Stack>

                <Divider sx={{ borderColor: "#273449", mb: 3 }} />

                {/* Clear User */}
                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteOutlineOutlined />}
                  onClick={handleClearUser}
                  sx={{ py: 1.5, fontWeight: 700 }}
                >
                  Clear User
                </Button>
              </>
            ) : (
              <>
                {/* Empty User State */}
                <Stack spacing={1.5} sx={{ alignItems: "center", mb: 4 }}>
                  <Avatar
                    sx={{
                      width: 75,
                      height: 75,
                      bgcolor: "rgba(99,102,241,0.15)",
                      color: "#ffffff",
                    }}
                  >
                    <Person sx={{ fontSize: 40 }} />
                  </Avatar>

                  <Typography variant="\1" sx={{ fontWeight: 700 }}>
                    No User Found
                  </Typography>

                  <Typography
                    variant="body2"
                    color="grey.500"
                    sx={{ textAlign: "center" }}
                  >
                    Add user information to get started.
                  </Typography>
                </Stack>

                <Alert
                  severity="info"
                  sx={{
                    mb: 3,
                    bgcolor: "rgba(59,130,246,0.08)",
                    color: "#93c5fd",
                  }}
                >
                  Create a user to manage their information.
                </Alert>

                {/* Create User Form */}
                <Stack spacing={2.5}>
                  <TextField
                    fullWidth
                    label="Username"
                    placeholder="Enter username"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Person sx={{ color: "grey.500" }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={{
                      "& .MuiInputBase-root": { color: "white" },
                      "& .MuiOutlinedInput-root fieldset": {
                        borderColor: "#475569",
                      },
                      "& .MuiInputLabel-root": { color: "#94a3b8" },
                    }}
                  />

                  <TextField
                    fullWidth
                    type="email"
                    label="Email Address"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: "grey.500" }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={{
                      "& .MuiInputBase-root": { color: "white" },
                      "& .MuiOutlinedInput-root fieldset": {
                        borderColor: "#475569",
                      },
                      "& .MuiInputLabel-root": { color: "#94a3b8" },
                    }}
                  />

                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<PersonAdd />}
                    onClick={handleSetUser}
                    sx={{
                      py: 1.8,
                      bgcolor: "#059669",
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#047857" },
                    }}
                  >
                    Create User
                  </Button>
                </Stack>
              </>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <Typography
          color="grey.600"
          variant="caption"
          sx={{ textAlign: "center", mt: 3, display: "block" }}
        >
          Powered by Redux Toolkit + Material UI
        </Typography>
      </Container>
    </Box>
  );
};

export default User;
