// Страница личного кабинета.
// User dashboard page.
"use client";

import {
  Card,
  CardContent,
  Typography,
  Container,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMockAuth } from "../../auth/mock-auth-context";
import { getPlanById } from "../../data/pricingPlans";
import DashboardChatButton from "../../components/DashboardChatButton";

// Получить отображаемое название тарифа.
// Get the display name for a tariff.
function getPlanDisplay(planId: string | null): string {
  if (!planId) return "Демо-тариф";
  const plan = getPlanById(planId);
  return plan ? plan.name : "Демо-тариф";
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, ready, completedPlanId } = useMockAuth();

  // Перенаправляет незалогиненного пользователя со защищённого личного кабинета.
  // Redirects a signed-out user away from the protected dashboard.
  useEffect(() => {
    if (ready && !user) {
      router.replace("/login");
    }
  }, [ready, router, user]);

  if (!ready || !user) return null;
  const currentUser = user;

  // Определяем, какой тариф показывать.
  // Determine which tariff to display.
  const displayTariff = getPlanDisplay(completedPlanId);

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Заголовок личного кабинета.
            User profile heading. */}
        <Typography variant="h5" component="h1" gutterBottom align="center">
          здесь будет личный кабинет пользователя
        </Typography>

        {/* Таблица данных пользователя.
            User data table. */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
              Данные пользователя
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Поле</TableCell>
                    <TableCell>Значение</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>{currentUser.id}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Логин</TableCell>
                    <TableCell>{currentUser.login}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Email</TableCell>
                    <TableCell>{currentUser.email}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Телефон</TableCell>
                    <TableCell>{currentUser.phone}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Имя</TableCell>
                    <TableCell>{currentUser.first_name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Фамилия</TableCell>
                    <TableCell>{currentUser.last_name}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Отчество</TableCell>
                    <TableCell>{currentUser.middle_name || "—"}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Дата рождения</TableCell>
                    <TableCell>{currentUser.birth_date || "—"}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Адрес</TableCell>
                    <TableCell>{currentUser.address || "—"}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Статус</TableCell>
                    <TableCell>{currentUser.is_active ? "Активный" : "Неактивный"}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Роль</TableCell>
                    <TableCell>{currentUser.role || "user"}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Тариф</TableCell>
                    <TableCell>{displayTariff}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Кнопка чата на дашборде — внизу страницы.
            Chat button on dashboard — at the bottom of the page. */}
        <DashboardChatButton />
      </Box>
    </Container>
  );
}
