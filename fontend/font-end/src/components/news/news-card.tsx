
import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box } from '@mui/material';
import type { NewsItem } from './news-list';

interface NewsCardProps {
  item: NewsItem;
  variant?: 'large' | 'small';
}

export const NewsCard: React.FC<NewsCardProps> = ({ item, variant = 'small' }) => {
  return (
    <Card sx={{ display: 'flex', flexDirection: variant === 'large' ? 'column' : 'row', height: '100%' }}>
      <CardMedia
        component="img"
        image={item.imageUrl}
        alt={item.title}
        sx={{
          width: variant === 'large' ? '100%' : 120,
          height: variant === 'large' ? 200 : 80,
          objectFit: 'cover',
        }}
      />
      <CardContent sx={{ flex: 1, p: 1 }}>
        <Typography variant="subtitle2" color="text.secondary">
          {item.date}
        </Typography>
        <Typography variant={variant === 'large' ? 'h6' : 'body1'} fontWeight={variant === 'large' ? 600 : 500}>
          {item.title}
        </Typography>
        {variant === 'large' && (
          <Typography variant="body2" color="text.secondary">
            {item.description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
