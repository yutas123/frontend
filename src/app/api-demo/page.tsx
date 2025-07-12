'use client';

import { Container, Typography, Box, Paper } from '@mui/material';
import { ApiPropertyList } from '@/feature/property/components/ApiProperty/ApiPropertyList';

export default function ApiDemoPage() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          API実装デモ
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          このページは、OpenAPIスキーマに基づいたAPI実装のデモです。
          <br />
          openapi-fetch + React Query + Material-UIを使用しています。
        </Typography>
      </Paper>

      <Box sx={{ mb: 3 }}>
        <ApiPropertyList />
      </Box>

      <Paper elevation={1} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          技術スタック
        </Typography>
        <Typography variant="body2" component="div">
          • <strong>API Client:</strong> openapi-fetch<br />
          • <strong>Data Fetching:</strong> @tanstack/react-query<br />
          • <strong>UI Components:</strong> Material-UI<br />
          • <strong>Type Safety:</strong> OpenAPI generated types
        </Typography>
      </Paper>
    </Container>
  );
}