import * as React from 'react';
import { Box, TextField, Button, Typography, Checkbox, FormControlLabel, Link, IconButton, InputAdornment } from '@mui/material';
import { useState } from 'react';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { toast } from 'react-toastify';
import { callPostAPI } from '../../api_utils/call-post-api';

export const LoginUser: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
const handleLogin = async () => {
  try {
    await callPostAPI("/Login/login", {
      username,
      password,
    });
    toast.success('Đăng nhập thành công', {
      position: 'bottom-right',
      autoClose: 3000,
      className: 'bg-black text-white font-bold rounded-lg shadow-lg',
    });

  } catch (error) {
    toast.error('Đăng nhập thất bại', {
      position: 'bottom-right',
      autoClose: 3000,
      className: 'bg-black text-white font-bold rounded-lg shadow-lg',
    });
  }
};



  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #000000 0%, #434343 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          borderRadius: 3,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          width: '360px',
          p: 4,
          color: '#fff',
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" mb={3} fontWeight="bold">
          Đăng nhập
        </Typography>

        <TextField
          fullWidth
          label="Tên đăng nhập hoặc Email"
          variant="filled"
          margin="normal"
          onChange={(e) => setUsername(e.target.value)}
          slotProps={{
            inputLabel: {
              sx: {
                color: 'rgba(255,255,255,0.7)',
              },
            },
            input: {
              sx: {
                color: '#fff',
              },
            },
            root: {
              sx: {
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: 1,
                '&::before': {
                  borderBottom: 'none',
                },
                '&:hover::before': {
                  borderBottom: 'none',
                },
                '&.Mui-focused::before': {
                  borderBottom: 'none',
                },
              },
            },
          }}
          sx={{
            '& .MuiFilledInput-root': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
            '& .MuiFilledInput-root:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
            },
            '& .MuiFilledInput-root.Mui-focused': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        />
        <TextField
          fullWidth
          label="Mật khẩu"
          variant="filled"
          type={showPassword ? 'text' : 'password'}
          margin="normal"
          onChange={(e) => setPassword(e.target.value)}
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
          InputProps={{
            style: { color: '#fff' },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Box display="flex" justifyContent="space-between" alignItems="center" mt={1} mb={2}>
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                sx={{ color: 'rgba(255,255,255,0.7)' }}
              />
            }
            label={<Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Ghi nhớ đăng nhập</Typography>}
          />
          <Link href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
            Quên mật khẩu?
          </Link>
        </Box>
        <Button
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: '#ffc107',
            color: '#000',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#e0a800' },
          }}
          onClick={handleLogin}
        >
          Đăng nhập
        </Button>
        <div className='flex justify-center gap-3 p-2 m-2'>
          <div>
            <img src='/logo/facebook.png' className='w-6' />
          </div>
          <div>
            <img src='/logo/google.png' className='w-6' />
          </div>
        </div>
        <Typography mt={2} fontSize={12} color="rgba(255,255,255,0.7)">
          Bạn chưa có tài khoản?{' '}
          <Link href="/register" underline="hover" sx={{ color: '#ffc107', fontWeight: 'bold' }}>
            Đăng ký
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};
