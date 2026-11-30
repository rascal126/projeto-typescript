import type { ReactNode } from "react";

import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import { AppHeader } from "../organisms/AppHeader";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
}

export function PageLayout({
  children,
  title,
}: PageLayoutProps) {
  return (
    <>
      <AppHeader />

      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          {title && (
            <Typography variant="h4" sx={{ mb: 3 }}>
              {title}
            </Typography>
          )}

          {children}
        </Box>
      </Container>
    </>
  );
}