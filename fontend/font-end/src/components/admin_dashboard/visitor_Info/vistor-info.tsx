import React, { useEffect, useState } from "react";
import { Paper, Typography, CircularProgress } from "@mui/material";

interface VisitorInfo {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  latitude: number;
  longitude: number;
}

export const VisitorInfo: React.FC = () => {
  const [info, setInfo] = useState<VisitorInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch location info");
        return res.json();
      })
      .then((data) => {
        setInfo(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Paper sx={{ p: 3, borderRadius: 2, maxWidth: 400 }}>
      <Typography variant="h6" gutterBottom>
        Visitor Information
      </Typography>
      <Typography>IP: {info?.ip}</Typography>
      <Typography>
        Location: {info?.city}, {info?.region}, {info?.country_name}
      </Typography>
      <Typography>
        Coordinates: {info?.latitude}, {info?.longitude}
      </Typography>
    </Paper>
  );
};
