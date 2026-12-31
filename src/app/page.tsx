// Корневая страница — резюме, пользователи, технологии, ссылки.
// Root page — resume, users, technologies, links.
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
  Link,
  Chip,
  Tooltip,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useRouter } from "next/navigation";
import { useMockAuth } from "../auth/mock-auth-context";
import { mockUsers, mockTariffs } from "../mocks/users";

// Список технологий, используемых в проекте.
// List of technologies used in the project.
const technologies = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "MUI v6",
  "Vitest 4",
  "Playwright",
  "MSW",
  "OpenSpec",
  "npm",
  "Git",
  "ESLint",
];

// Проекты для раздела серверной разработки.
// Projects for the backend development section.
const backendProjects = ["PHP Laravel", "PHP Symphony", "NodeJS", "Python", "Java"];

export default function Home() {
  const router = useRouter();
  const { login } = useMockAuth();

  const handleUserClick = (user: (typeof mockUsers)[number]) => {
    if (!user.is_active) return;
    login(user);
    router.push("/dashboard");
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Резюме */}
        {/* Resume */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" component="h1" gutterBottom>
              Резюме
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Портфолио и резюме разработчика.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Link href="/" underline="always">
                Главная
              </Link>
              <Link
                href="https://hh.ru/resume/3bf9acbfff0216f6e30039ed1f74746255364a?hhtmFrom=main"
                target="_blank"
                rel="noopener noreferrer"
                underline="always"
              >
                HH.ru — резюме
              </Link>
              <Link href="/resume/resume.pdf" underline="always">
               Скачать
              </Link>
            </Box>
          </CardContent>
        </Card>

        {/* Тестовые пользователи */}
        {/* Test users */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Тестовые пользователи
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Логин</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Телефон</TableCell>
                    <TableCell>Тариф</TableCell>
                    <TableCell>Роль</TableCell>
                    <TableCell>Пароль</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockUsers.map((user) => (
                    <Tooltip
                      key={user.id}
                      title={`Авторизоваться под пользователем ${user.first_name} ${user.last_name}`}
                    >
                      <TableRow
                        onClick={() => handleUserClick(user)}
                        sx={{
                          cursor: "pointer",
                          opacity: user.is_active ? 1 : 0.5,
                          "&:hover": { backgroundColor: "action.hover" },
                        }}
                      >
                        <TableCell>{user.id}</TableCell>
                        <TableCell>{user.login}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone}</TableCell>
                        <TableCell>{mockTariffs[user.id] || "—"}</TableCell>
                        <TableCell>{user.role || "user"}</TableCell>
                        <TableCell>password123</TableCell>
                      </TableRow>
                    </Tooltip>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Используемые технологии */}
        {/* Technologies used */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Используемые технологии
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {technologies.map((tech) => (
                <Chip key={tech} label={tech} color="primary" variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Раздел с проектами баз данных */}
        {/* Database projects section */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Базы данных
            </Typography>
            <Link
              href="https://github.com/alexander307/db"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
            >
              База данных
            </Link>
          </CardContent>
        </Card>

        {/* Аналогичные проекты */}
        {/* Similar projects */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Аналогичные проекты
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Ссылки на проекты с аналогичным функционалом на других фреймворках:
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Angular</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Angular (скоро)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Vue</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Vue (скоро)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Svelte</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Svelte (скоро)
                </Link>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Happy Puzzle проект */}
        {/* Happy Puzzle project */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Happy Puzzle
            </Typography>
            <Link
              href="https://happypuzzle.parsik.space"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{ display: "block", mb: 1 }}
            >
              https://happypuzzle.parsik.space
            </Link>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Test yourself! in amazing puzzle's journey. Create your puzzle. Just for you.
              Your adventure begins now!
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {["Vite", "TypeScript", "React", "Phaser", "Zustand", "Vitest", "Playwright"].map((tech) => (
                <Chip key={tech} label={tech} size="small" variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Раздел серверной разработки */}
        {/* Backend development section */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Backend
            </Typography>
            <Grid container spacing={2}>
              {backendProjects.map((project) => (
                <Grid key={project} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Typography variant="subtitle2">{project}</Typography>
                  <Chip label="Скоро" color="default" variant="outlined" />
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
