import * as React from 'react';
import { Box, TextField, Button, Typography, Checkbox, FormControlLabel, Link, IconButton, InputAdornment } from '@mui/material';
import { useState } from 'react';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

export const RegisterUser: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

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
          Đăng ký
        </Typography>

        <TextField
          fullWidth
          label="Tên đăng nhập"
          variant="filled"
          margin="normal"
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
          InputProps={{ style: { color: '#fff' } }}
        />

        <TextField
          fullWidth
          label="Email"
          variant="filled"
          margin="normal"
          type="email"
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
          InputProps={{ style: { color: '#fff' } }}
        />

        <TextField
          fullWidth
          label="Mật khẩu"
          variant="filled"
          type={showPassword ? 'text' : 'password'}
          margin="normal"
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

        <TextField
          fullWidth
          label="Xác nhận mật khẩu"
          variant="filled"
          type={showConfirmPassword ? 'text' : 'password'}
          margin="normal"
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.7)' } }}
          InputProps={{
            style: { color: '#fff' },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                  aria-label={showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              sx={{ color: 'rgba(255,255,255,0.7)' }}
            />
          }
          label={
            <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
              Tôi đồng ý với{' '}
              <Link href="#" underline="hover" sx={{ color: '#ffc107' }}>
                điều khoản sử dụng
              </Link>
            </Typography>
          }
          sx={{ mt: 2 }}
        />

        <Button
          fullWidth
          variant="contained"
          disabled={!agreeTerms}
          sx={{
            backgroundColor: '#ffc107',
            color: '#000',
            fontWeight: 'bold',
            mt: 2,
            '&:hover': { backgroundColor: '#e0a800' },
          }}
        >
          Đăng ký
        </Button>

        <Typography mt={3} fontSize={12} color="rgba(255,255,255,0.7)">
          Bạn đã có tài khoản?{' '}
          <Link href="#" underline="hover" sx={{ color: '#ffc107', fontWeight: 'bold' }}>
            Đăng nhập
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};
