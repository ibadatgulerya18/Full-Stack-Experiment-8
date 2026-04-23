import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  AppBar,
  Toolbar,
  Menu,
  MenuItem,
  Avatar,
  Divider
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";

export default function Dashboard() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      {/* Navigation Bar */}
      <AppBar position="static" sx={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <DashboardIcon sx={{ fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Dashboard
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{
                bgcolor: "#667eea",
                cursor: "pointer"
              }}
              onClick={handleProfileMenuOpen}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem disabled>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {user?.name}
                </Typography>
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => navigate("/profile")}>
                Profile
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <LogoutIcon sx={{ mr: 1 }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "calc(100vh - 64px)", py: 4 }}>
        <Container maxWidth="lg">
          {/* Welcome Card */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
              Welcome, {user?.name}! 👋
            </Typography>
            <Typography variant="body1" color="textSecondary">
              You are logged in as a <strong>{user?.role?.toUpperCase()}</strong>
            </Typography>
          </Paper>

          {/* Dashboard Stats */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <DashboardIcon sx={{ fontSize: 40, color: "#667eea", mb: 1 }} />
                  <Typography variant="h5">Dashboard</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Access your dashboard
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <PeopleIcon sx={{ fontSize: 40, color: "#764ba2", mb: 1 }} />
                  <Typography variant="h5">Profile</Typography>
                  <Typography variant="body2" color="textSecondary">
                    View your profile
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {user?.role === "admin" && (
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent sx={{ textAlign: "center" }}>
                    <PeopleIcon sx={{ fontSize: 40, color: "#667eea", mb: 1 }} />
                    <Typography variant="h5">Users</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Manage all users
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            )}

            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <LogoutIcon sx={{ fontSize: 40, color: "#e74c3c", mb: 1 }} />
                  <Typography variant="h5">Logout</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Sign out
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* User Information Table */}
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
              📊 Your Information
            </Typography>
            <Box sx={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  <tr style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>Name:</td>
                    <td style={{ padding: "12px" }}>{user?.name}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>Email:</td>
                    <td style={{ padding: "12px" }}>{user?.email}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>Role:</td>
                    <td style={{ padding: "12px" }}>
                      <Box
                        sx={{
                          display: "inline-block",
                          backgroundColor:
                            user?.role === "admin" ? "#667eea" : "#764ba2",
                          color: "white",
                          px: 2,
                          py: 0.5,
                          borderRadius: 1
                        }}
                      >
                        {user?.role?.toUpperCase()}
                      </Box>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>Member Since:</td>
                    <td style={{ padding: "12px" }}>
                      {new Date(user?.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                </tbody>
              </table>
            </Box>
          </Paper>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
            <Button
              variant="contained"
              onClick={() => navigate("/profile")}
              sx={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" }}
            >
              View Profile
            </Button>

            {user?.role === "admin" && (
              <Button
                variant="contained"
                onClick={() => navigate("/users")}
                sx={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)" }}
              >
                Manage Users
              </Button>
            )}

            <Button
              variant="outlined"
              color="error"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
