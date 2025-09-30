"use client";

import * as React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Alert,
  IconButton,
} from "@mui/material";
import { DataGrid, GridColDef, GridActionsCellItem } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import ClearIcon from "@mui/icons-material/Clear";

interface Idioma {
  id: string;
  descripcion: string;
}

// Clave para localStorage
const STORAGE_KEY = "idiomas-crud-pure";

// Datos iniciales por defecto
const IDIOMAS_INICIALES: Idioma[] = [
  { id: "es", descripcion: "Español" },
  { id: "en", descripcion: "Inglés" },
  { id: "fr", descripcion: "Francés" },
  { id: "de", descripcion: "Alemán" },
];

export default function IdiomasPage() {
  const [idiomas, setIdiomas] = React.useState<Idioma[]>([]);
  const [nuevo, setNuevo] = React.useState<Idioma>({ id: "", descripcion: "" });
  const [editando, setEditando] = React.useState<string | null>(null);
  const [editandoData, setEditandoData] = React.useState<Idioma>({ id: "", descripcion: "" });
  const [mensaje, setMensaje] = React.useState<{ tipo: "success" | "error"; texto: string } | null>(null);

  // Función para verificar si estamos en el cliente
  const isClient = typeof window !== "undefined";

  // Función para mostrar mensajes temporales
  const mostrarMensaje = (tipo: "success" | "error", texto: string) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 3000);
  };

  // Función para inicializar localStorage si está vacío
  const inicializarLocalStorage = () => {
    if (!isClient) return IDIOMAS_INICIALES;
    
    const datosGuardados = localStorage.getItem(STORAGE_KEY);
    if (!datosGuardados) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(IDIOMAS_INICIALES));
      return IDIOMAS_INICIALES;
    }
    return JSON.parse(datosGuardados);
  };

  // Función para guardar en localStorage
  const guardarEnLocalStorage = (nuevosIdiomas: Idioma[]) => {
    if (!isClient) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevosIdiomas));
  };

  const cargarIdiomas = () => {
    try {
      console.log("Cargando idiomas desde localStorage...");
      const idiomasLocal = inicializarLocalStorage();
      console.log("Idiomas cargados:", idiomasLocal);
      setIdiomas(idiomasLocal);
    } catch (error) {
      console.error("Error al cargar idiomas:", error);
      setIdiomas(IDIOMAS_INICIALES);
      mostrarMensaje("error", "Error al cargar idiomas");
    }
  };

  const crearIdioma = () => {
    if (!nuevo.id || !nuevo.descripcion) {
      mostrarMensaje("error", "ID y descripción son requeridos");
      return;
    }
    if (!isClient) return;
    
    try {
      console.log("Creando idioma:", nuevo);
      const idiomasActuales = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      
      // Verificar si ya existe un idioma con ese ID
      if (idiomasActuales.some((idioma: Idioma) => idioma.id === nuevo.id)) {
        mostrarMensaje("error", "Ya existe un idioma con ese ID");
        return;
      }
      
      const nuevosIdiomas = [...idiomasActuales, nuevo];
      guardarEnLocalStorage(nuevosIdiomas);
      setIdiomas(nuevosIdiomas);
      setNuevo({ id: "", descripcion: "" });
      mostrarMensaje("success", "Idioma creado exitosamente");
      console.log("Idioma creado exitosamente");
    } catch (error) {
      console.error("Error al crear idioma:", error);
      mostrarMensaje("error", "Error al crear idioma");
    }
  };

  const eliminarIdioma = (id: string) => {
    if (!isClient) return;
    
    try {
      console.log("Eliminando idioma con ID:", id);
      const idiomasActuales = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      const nuevosIdiomas = idiomasActuales.filter((idioma: Idioma) => idioma.id !== id);
      guardarEnLocalStorage(nuevosIdiomas);
      setIdiomas(nuevosIdiomas);
      mostrarMensaje("success", "Idioma eliminado exitosamente");
      console.log("Idioma eliminado exitosamente. Idiomas restantes:", nuevosIdiomas.length);
    } catch (error) {
      console.error("Error al eliminar idioma:", error);
      mostrarMensaje("error", "Error al eliminar idioma");
    }
  };

  const iniciarEdicion = (idioma: Idioma) => {
    setEditando(idioma.id);
    setEditandoData({ ...idioma });
  };

  const cancelarEdicion = () => {
    setEditando(null);
    setEditandoData({ id: "", descripcion: "" });
  };

  const guardarEdicion = () => {
    if (!editandoData.descripcion) {
      mostrarMensaje("error", "La descripción es requerida");
      return;
    }
    if (!isClient) return;

    try {
      const idiomasActuales = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      const nuevosIdiomas = idiomasActuales.map((idioma: Idioma) =>
        idioma.id === editando ? editandoData : idioma
      );
      guardarEnLocalStorage(nuevosIdiomas);
      setIdiomas(nuevosIdiomas);
      setEditando(null);
      setEditandoData({ id: "", descripcion: "" });
      mostrarMensaje("success", "Idioma actualizado exitosamente");
    } catch (error) {
      console.error("Error al actualizar idioma:", error);
      mostrarMensaje("error", "Error al actualizar idioma");
    }
  };

  const limpiarLocalStorage = () => {
    if (!isClient) return;
    localStorage.removeItem(STORAGE_KEY);
    cargarIdiomas();
    mostrarMensaje("success", "LocalStorage limpiado, datos reiniciados");
  };

  React.useEffect(() => {
    cargarIdiomas();
  }, []);

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", flex: 1 },
    {
      field: "descripcion",
      headerName: "Descripción",
      flex: 2,
      renderCell: (params) => {
        if (editando === params.row.id) {
          return (
            <TextField
              value={editandoData.descripcion}
              onChange={(e) => setEditandoData({ ...editandoData, descripcion: e.target.value })}
              size="small"
              fullWidth
              variant="standard"
            />
          );
        }
        return params.value;
      },
    },
    {
      field: "acciones",
      type: "actions",
      headerName: "Acciones",
      width: 120,
      cellClassName: "actions",
      getActions: (params) => {
        const isInEditMode = editando === params.row.id;

        if (isInEditMode) {
          return [
            <GridActionsCellItem
              icon={<SaveIcon />}
              label="Guardar"
              onClick={guardarEdicion}
              color="primary"
            />,
            <GridActionsCellItem
              icon={<CancelIcon />}
              label="Cancelar"
              onClick={cancelarEdicion}
              color="inherit"
            />,
          ];
        }

        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Editar"
            onClick={() => iniciarEdicion(params.row)}
            color="inherit"
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Eliminar"
            onClick={() => eliminarIdioma(params.row.id)}
            color="inherit"
          />,
        ];
      },
    },
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Gestión de Idiomas
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Sistema CRUD con Material-UI puro (sin Toolpad Core)
      </Typography>

      {mensaje && (
        <Alert severity={mensaje.tipo} sx={{ mb: 3 }}>
          {mensaje.texto}
        </Alert>
      )}

      {/* Información de debug */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            💾 Información de Almacenamiento
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>Almacenamiento:</strong> localStorage del navegador
            <br />
            <strong>Clave:</strong> {STORAGE_KEY}
            <br />
            <strong>Idiomas cargados:</strong> {idiomas.length}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            startIcon={<ClearIcon />}
            onClick={limpiarLocalStorage}
            sx={{ mt: 1 }}
          >
            Limpiar localStorage
          </Button>
        </CardContent>
      </Card>

      {/* Formulario para crear nuevos idiomas */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Agregar Nuevo Idioma
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="ID"
              value={nuevo.id}
              onChange={(e) => setNuevo({ ...nuevo, id: e.target.value })}
              size="small"
              placeholder="ej: pt, it, ja"
            />
            <TextField
              label="Descripción"
              value={nuevo.descripcion}
              onChange={(e) => setNuevo({ ...nuevo, descripcion: e.target.value })}
              size="small"
              placeholder="ej: Portugués, Italiano, Japonés"
              sx={{ flex: 1 }}
            />
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={crearIdioma}
            >
              Crear
            </Button>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={cargarIdiomas}
            >
              Recargar
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Tabla de idiomas */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Lista de Idiomas
          </Typography>
          <div style={{ height: 400, width: "100%" }}>
            <DataGrid
              rows={idiomas}
              columns={columns}
              getRowId={(row) => row.id}
              disableRowSelectionOnClick
              density="compact"
            />
          </div>
        </CardContent>
      </Card>
    </Box>
  );
}