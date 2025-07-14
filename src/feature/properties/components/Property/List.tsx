'use client';

import { Business } from '@mui/icons-material';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Paper, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import type React from 'react';
import type { Property } from '@/feature/property/types/property';

interface PropertyListProps {
  properties: Property[];
}

export const PropertyList: React.FC<PropertyListProps> = ({ properties }) => {
  const router = useRouter();

  const handlePropertyClick = (propertyId: string) => {
    router.push(`/property/${propertyId}`);
  };

  if (properties.length === 0) {
    return (
      <Box textAlign='center' py={8}>
        <Typography variant='h6' color='text.secondary'>
          No properties found matching the criteria
        </Typography>
      </Box>
    );
  }

  return (
    <Paper>
      <List>
        {properties.map((property, index) => (
          <ListItem key={property.value} divider={index < properties.length - 1} disablePadding>
            <ListItemButton
              onClick={() => handlePropertyClick(property.value)}
              data-testid={`property-item-${property.value}`}
              sx={{
                overflow: 'hidden',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon>
                <Business color='primary' />
              </ListItemIcon>
              <ListItemText primary={property.label} secondary={`ID: ${property.value}`} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};
