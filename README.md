# MUI CRUD Pure

Una aplicación CRUD completa construida con Next.js y Material-UI, sin dependencias de Toolpad. Esta es una versión limpia y mantenible para gestión de idiomas.

## 🚀 Características

- ✅ **CRUD Completo**: Crear, leer, actualizar y eliminar idiomas
- ✅ **Material-UI v7**: Interfaz moderna y responsive
- ✅ **localStorage**: Persistencia de datos en el cliente
- ✅ **TypeScript**: Tipado fuerte para mayor robustez
- ✅ **Next.js 15**: Framework React moderno con Turbopack
- ✅ **Menú Colapsible**: Navegación optimizada para el espacio
- ✅ **Responsive Design**: Funciona en desktop y móvil

## 🛠️ Tecnologías

- [Next.js 15](https://nextjs.org/)
- [React 18](https://reactjs.org/)
- [Material-UI v7](https://mui.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Emotion](https://emotion.sh/) para styling

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/andresaya1986/mui-crud-pure.git

# Navegar al directorio
cd mui-crud-pure

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

## 🎯 Uso

1. **Agregar Idioma**: Usa el formulario para añadir nuevos idiomas
2. **Editar Idioma**: Haz clic en el botón de edición en cualquier fila
3. **Eliminar Idioma**: Usa el botón de eliminar (con confirmación)
4. **Navegación**: El menú lateral es colapsible para optimizar el espacio

## 📁 Estructura del Proyecto

```
mui-crud-pure/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal con navegación
│   │   ├── page.tsx            # Página de inicio
│   │   └── idiomas/
│   │       └── page.tsx        # Interfaz CRUD de idiomas
│   └── globals.css             # Estilos globales
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Ejecutar en producción
npm run lint         # Linter de código
```

## 📊 Datos

Los datos se almacenan localmente en el navegador usando `localStorage`. Para usar una base de datos real, puedes:

1. Configurar una API backend
2. Reemplazar las llamadas a localStorage con fetch/axios
3. Usar servicios como Supabase, Firebase, o MongoDB

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una branch para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👤 Autor

**Andrés Aya** - [@andresaya1986](https://github.com/andresaya1986)