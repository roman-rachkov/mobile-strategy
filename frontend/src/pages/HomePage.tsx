import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  };

  return (
    <Box
      sx={{
        marginTop: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: 'background.paper',
        padding: 3,
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        Добро пожаловать в Космический Ковчег!
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Вы успешно вошли в систему.
      </Typography>
      <Button variant="contained" color="secondary" onClick={handleLogout}>
        Выйти
      </Button>
    </Box>
  );
};

export default HomePage;
