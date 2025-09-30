import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import LanguageIcon from "@mui/icons-material/Language";
import Link from "next/link";

export default function HomePage() {
  return (
    <Box>
      <Typography variant="h3" component="h1" gutterBottom>
        Bienvenido al Sistema CRUD
      </Typography>
      
      <Typography variant="h6" color="text.secondary" paragraph>
        Versión alternativa usando solo Material-UI, sin dependencias de Toolpad Core
      </Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <LanguageIcon sx={{ mr: 1 }} />
                <Typography variant="h5" component="h2">
                  Gestión de Idiomas
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" paragraph>
                Administra idiomas con funcionalidades completas de CRUD.
                Los datos se almacenan en localStorage del navegador.
              </Typography>
              <Button
                variant="contained"
                component={Link}
                href="/idiomas"
                startIcon={<LanguageIcon />}
              >
                Ir a Idiomas
              </Button>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Características
              </Typography>
              <Typography variant="body2" color="text.secondary" component="div">
                <ul>
                  <li>✅ Sin dependencias de Toolpad</li>
                  <li>✅ Material-UI puro y moderno</li>
                  <li>✅ Persistencia en localStorage</li>
                  <li>✅ Responsive design</li>
                  <li>✅ TypeScript completo</li>
                  <li>✅ Next.js 15 con Turbopack</li>
                </ul>
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
}