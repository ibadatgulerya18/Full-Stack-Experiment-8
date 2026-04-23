import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SecurityIcon from "@mui/icons-material/Security";

export default function Unauthorized() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ backgroundColor: "#f5f5f5", padding: 2 }}
    >
      <Container maxWidth="sm">
        <Paper elevation={6} sx={{ padding: 4, textAlign: "center" }}>
          <SecurityIcon
            sx={{ fontSize: 80, color: "#e74c3c", mb: 2 }}
          />

          <Typography
            variant="h3"
            sx={{ fontWeight: "bold", color: "#e74c3c", mb: 2 }}
          >
            Access Denied
          </Typography>

          <Typography
            variant="body1"
            color="textSecondary"
            sx={{ mb: 3 }}
          >
            You don't have permission to access this page. This area is
            restricted to users with specific roles.
          </Typography>

          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            {isAuthenticated ? (
              <>
                <Button
                  variant="contained"
                  onClick={() => navigate("/dashboard")}
                  sx={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" }}
                >
                  Go to Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="contained"
                  onClick={() => navigate("/login")}
                  sx={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" }}
                >
                  Go to Login
                </Button>
              </>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
