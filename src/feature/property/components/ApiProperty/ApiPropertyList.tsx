import type React from 'react';
import { Box, Card, CardContent, Typography, List, ListItem, ListItemText, CircularProgress, Alert } from '@mui/material';
import { useApiProperties } from '../../hooks/useApiProperty';
import type { components } from '@/shared/libs/api/types/schema';

type Property = components['schemas']['Property'];

export function ApiPropertyList() {
  const { data: properties = [], isLoading, error } = useApiProperties();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress />
        <Typography variant="body2" sx={{ ml: 2 }}>
          プロパティを読み込み中...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error instanceof Error ? error.message : 'プロパティの読み込みに失敗しました'}
      </Alert>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          APIプロパティリスト
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {properties.length}件のプロパティが見つかりました
        </Typography>

        {properties.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
            プロパティがありません
          </Typography>
        ) : (
          <List>
            {properties.map((property: Property) => (
              <ListItem key={property.value} divider>
                <ListItemText
                  primary={<Typography variant="subtitle1">{property.label}</Typography>}
                  secondary={<Typography variant="body2" color="text.secondary">値: {property.value}</Typography>}
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}