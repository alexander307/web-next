"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useState } from "react";
import { useMockAuth } from "../../auth/mock-auth-context";

// Демонстрационные тарифные планы с возможностями и идентификаторами выбора.
// Demo pricing plans with features and selection identifiers.
const plans = [
  {
    id: "starter",
    name: "Стартовый",
    features: [
      "Базовый набор возможностей (демо)",
      "Одно демонстрационное преимущество",
    ],
  },
  {
    id: "standard",
    name: "Стандартный",
    features: [
      "Расширенный набор возможностей (демо)",
      "Два демонстрационных преимущества",
    ],
  },
  {
    id: "premium",
    name: "Премиум",
    features: [
      "Полный набор возможностей (демо)",
      "Три демонстрационных преимущества",
    ],
  },
];

// Страница каталога тарифов с выбором плана для авторизованного пользователя.
// Pricing catalog page with plan selection for an authenticated user.
export default function PricingPage() {
  const { user } = useMockAuth();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Тарифы
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 3 }}>
          Демонстрационные данные — цены и состав тарифов будут уточнены.
        </Typography>
        <Grid container spacing={3}>
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <Grid key={plan.id} size={{ xs: 12, md: 4 }}>
                <Card
                  component="article"
                  sx={{
                    height: "100%",
                    border: isSelected ? 2 : 1,
                    borderColor: isSelected ? "primary.main" : "divider",
                  }}
                >
                  <CardContent>
                    <Typography variant="h5" component="h2" gutterBottom>
                      {plan.name}
                    </Typography>
                    <Typography variant="h6" component="p">
                      Цена уточняется
                    </Typography>
                    <List>
                      {plan.features.map((feature) => (
                        <ListItem key={feature} disablePadding>
                          <ListItemText primary={feature} />
                        </ListItem>
                      ))}
                    </List>
                    {user && (
                      <Button
                        fullWidth
                        variant={isSelected ? "contained" : "outlined"}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedPlan(plan.id)}
                      >
                        {isSelected ? "Выбрано" : "Выбрать"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          {user ? (
            selectedPlan && (
              <Button component={Link} href="/payment" variant="contained">
                Оплатить
              </Button>
            )
          ) : (
            <Button component={Link} href="/login" variant="contained">
              Войти для оплаты
            </Button>
          )}
        </Box>
      </Box>
    </Container>
  );
}
