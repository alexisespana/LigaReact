import {
  Box,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell  from "@mui/material/TableCell";


export const PortadaTablaGoleadores = ({ goleadores }) => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          "& > :not(style)": {
            m: 1,
          },
        }}
      >
        {!goleadores ? (
          "no llega posicionesEquipos"
        ) : (
          <TableContainer component={Paper} elevation={12}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell
                    align="center"
                    colSpan={4}
                    sx={{
                      color: "#fff",
                      bgcolor: "#00adef",
                      fontWeight: "bold",
                      fontSize: {
                        lg: "24px",
                        xs: "h5.fontSize",
                      },
                    }}
                  >
                    Tabla de Goleadores
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Post</TableCell>
                  <TableCell>Equipos</TableCell>
                  <TableCell>Goles</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {goleadores.map((item, key) => (
                  <TableRow
                    key={key}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell>{item.lugar}</TableCell>
                    <TableCell>
                      {item.jugador.nombre} {item.jugador.apellidos}
                    </TableCell>
                    <TableCell>{item.cant_goles}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </>
  );
};
