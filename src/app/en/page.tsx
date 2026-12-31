// Английская версия главной страницы — резюме, пользователи, технологии, ссылки.
// English version of the root page — resume, users, technologies, links.
"use client";

import AppLayout from "../../components/Layout";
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
import { useMockAuth } from "../../auth/mock-auth-context";
import { mockUsers, mockTariffs } from "../../mocks/users";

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
    <AppLayout>
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Resume */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" component="h1" gutterBottom>
              Resume
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Developer portfolio and resume.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Link
                href="https://hh.ru/resume/3bf9acbfff0216f6e30039ed1f74746255364a?hhtmFrom=main"
                target="_blank"
                rel="noopener noreferrer"
                underline="always"
              >
                HH.ru — Resume
              </Link>
              <Link href="/resume/resume.pdf" underline="always">
                Download
              </Link>
            </Box>
          </CardContent>
        </Card>

        {/* Test users */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Test Users
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Login</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Tariff</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Password</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockUsers.map((user) => (
                    <Tooltip
                      key={user.id}
                      title={`Log in as ${user.first_name} ${user.last_name}`}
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

        {/* Technologies used */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Technologies Used
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {technologies.map((tech) => (
                <Chip key={tech} label={tech} color="primary" variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Database projects section */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Databases
            </Typography>
            <Link
              href="https://github.com/alexander307/db"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
            >
              Database
            </Link>
          </CardContent>
        </Card>

        {/* Similar projects */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Similar Projects
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Links to projects with similar functionality on other frameworks:
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Angular</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Angular Project (coming soon)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Vue</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Vue Project (coming soon)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Svelte</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Svelte Project (coming soon)
                </Link>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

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
                  <Chip label="Coming soon" color="default" variant="outlined" />
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Container>
    </AppLayout>
  );
}
