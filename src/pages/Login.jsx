
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary example credentials
    if (email === "admin@gmail.com" && password === "admin123") {
      localStorage.setItem("isAuth", "true");
      navigate("/dashboard");
    } else {
      setError("Incorrect email or password");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #090909, #191919, #101010)",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 4,
          borderRadius: 4,
          backgroundColor: "#202020",
          color: "white",
          border: "1px solid #383838",
        }}
      >
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              backgroundColor: "#343434",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 30, color: "#d4af70" }} />
          </Box>

          <Typography variant="h4" fontWeight="bold">
            Admin Login
          </Typography>

          <Typography sx={{ color: "#aaa", mt: 1 }}>
            Sign in to manage your movies
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleLogin}>
          <Typography sx={{ mb: 1, fontWeight: 600 }}>
            Email address
          </Typography>

          <TextField
            fullWidth
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                color: "white",
                backgroundColor: "#292929",
                borderRadius: 2,
                "& fieldset": { borderColor: "#444" },
                "&:hover fieldset": { borderColor: "#d4af70" },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: "#aaa" }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Typography sx={{ mb: 1, fontWeight: 600 }}>
            Password
          </Typography>

          <TextField
            fullWidth
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                color: "white",
                backgroundColor: "#292929",
                borderRadius: 2,
                "& fieldset": { borderColor: "#444" },
                "&:hover fieldset": { borderColor: "#d4af70" },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: "#aaa" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#aaa" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              py: 1.5,
              borderRadius: 2,
              backgroundColor: "#d4af70",
              color: "#111",
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "16px",
              "&:hover": {
                backgroundColor: "#bd9659",
              },
            }}
          >
            Login to Dashboard
          </Button>
        </Box>

        <Typography
          sx={{
            textAlign: "center",
            color: "#777",
            fontSize: 12,
            mt: 4,
          }}
        >
          Restricted access · Admin only
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
