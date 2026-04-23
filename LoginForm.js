import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Backdrop
} from "@mui/material";
import { useAuth } from "./context/AuthContext";

// Sample credentials
const SAMPLE_CREDENTIALS = {
  admin: { email: "admin@gmail.com", password: "admin123" },
  user: { email: "user@gmail.com", password: "user123" }
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const emailValue = watch("email");
  const passwordValue = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setMessage(null);

    // Simulate a brief delay for better UX
    setTimeout(async () => {
      const result = await login(data.email, data.password);

      if (result.success) {
        setMessage({
          type: "success",
          text: `Welcome ${result.data.user.name}! Redirecting...`
        });
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        setMessage({
          type: "error",
          text: result.error || "Invalid credentials"
        });
        setIsLoading(false);
      }
    }, 500);
  };

  const fillCredentials = (role) => {
    const creds = SAMPLE_CREDENTIALS[role];
    setValue("email", creds.email);
    setValue("password", creds.password);
  };

  return (
    <>
      <Backdrop open={isLoading} sx={{ zIndex: 1201 }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{ backgroundColor: "#f5f5f5", padding: 2 }}
      >
        <Box sx={{ width: "100%", maxWidth: 500 }}>
          {/* Login Form Card */}
          <Paper elevation={6} sx={{ padding: 4, marginBottom: 3 }}>
            <Typography
              variant="h4"
              textAlign="center"
              mb={3}
              sx={{ fontWeight: "bold", color: "#1976d2" }}
            >
              🔐 Login
            </Typography>

            {message && (
              <Alert severity={message.type} sx={{ mb: 3 }}>
                {message.text}
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Email */}
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
                Email Address
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your email"
                margin="normal"
                sx={{ mb: 2 }}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format"
                  }
                })}
                error={!!errors.email}
                helperText={errors.email?.message}
                disabled={isLoading}
              />

              {/* Password */}
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
                Password
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your password"
                type="password"
                margin="normal"
                sx={{ mb: 3 }}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Minimum 4 characters required"
                  }
                })}
                error={!!errors.password}
                helperText={errors.password?.message}
                disabled={isLoading}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{ mt: 2, mb: 2 }}
                disabled={isLoading || !emailValue || !passwordValue}
              >
                {isLoading ? <CircularProgress size={24} /> : "Sign In"}
              </Button>
            </form>
          </Paper>

          {/* Sample Credentials Card */}
          <Paper elevation={3} sx={{ padding: 3 }}>
            <Typography
              variant="h6"
              textAlign="center"
              mb={2}
              sx={{ fontWeight: "bold", color: "#333" }}
            >
              📋 Sample Credentials
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f0f0f0" }}>
                    <TableCell align="center" sx={{ fontWeight: "bold" }}>
                      Role
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: "bold" }}>
                      Email
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: "bold" }}>
                      Password
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: "bold" }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        👨‍💼 Admin
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontSize: "0.85rem" }}>
                        {SAMPLE_CREDENTIALS.admin.email}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontSize: "0.85rem" }}>
                        {SAMPLE_CREDENTIALS.admin.password}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => fillCredentials("admin")}
                        disabled={isLoading}
                      >
                        Fill
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        👤 User
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontSize: "0.85rem" }}>
                        {SAMPLE_CREDENTIALS.user.email}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontSize: "0.85rem" }}>
                        {SAMPLE_CREDENTIALS.user.password}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => fillCredentials("user")}
                        disabled={isLoading}
                      >
                        Fill
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            <Divider sx={{ my: 2 }} />

            <Card sx={{ backgroundColor: "#e3f2fd", mb: 2 }}>
              <CardContent sx={{ py: 1, px: 2 }}>
                <Typography variant="caption" color="textSecondary" display="block">
                  💡 Tips:
                </Typography>
                <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 0.5 }}>
                  • Click "Fill" to populate the form with sample credentials
                </Typography>
                <Typography variant="caption" color="textSecondary" display="block">
                  • Admin role has full access to all features
                </Typography>
                <Typography variant="caption" color="textSecondary" display="block">
                  • User role has limited access to basic features
                </Typography>
              </CardContent>
            </Card>
          </Paper>
        </Box>
      </Box>
    </>
  );
}