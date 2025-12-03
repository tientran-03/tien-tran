import { Box, CircularProgress } from '@mui/material';
import React, { type FC } from 'react';

type LoadingProps = {
  message?: string
};

export const Loading :React.FC =()=>{
  return (
  <Box sx={{ display: 'flex' }}>
      <CircularProgress />
    </Box>
  );
};
