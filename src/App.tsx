import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Resultados, TablasPosiciones, Inicio, ErrorPage } from "./components/";
import { Box, Container } from "@mui/material";
import { DetallesResultados } from "./components/Resultados/DetallesResultados/DetallesResultados";
import { MenuHooks } from "./Hooks/MenuHooks";
import { Header } from "./components/NavBar/Header";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Inicio />,
  },

  {
    path: "/TablaPosiciones/",
    element: <TablasPosiciones />,
    errorElement: <ErrorPage />,
  },

  // {
  //   path: "/Resultados/",
  //   element: <Resultados />,
  // },
  {
    path: "/Resultados/Categoria/:id",
    element: <Resultados />,
  },

  {
    path: "/Resultado/:id",
    element: <DetallesResultados />,
  },
]);
function App() {
  const { menu } = MenuHooks();

  return (
    <Container maxWidth="xl">
      <Header  />
      <Box sx={{ mt: { xs: 6, sm: 6 } }}>
        <RouterProvider router={router} />
      </Box>
    </Container>
  );
}

export default App;
