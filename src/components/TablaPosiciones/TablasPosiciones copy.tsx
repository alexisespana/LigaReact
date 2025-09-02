import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import Tooltip from '@mui/material/Tooltip';

import { TablaPosicionesHooks } from "../../Hooks/TablaPosicionesHooks";

export const TablasPosiciones = () => {
  const { posicionesEquipos } = TablaPosicionesHooks();
  // console.log(posicionesEquipos);

  return (
    <>
      {!posicionesEquipos ? (
        "no llega posicionesEquipos"
      ) : (
        <Box display="flex" justifyContent="center" alignItems="center">
          <Grid
            container
            alignContent={"center"}
            spacing={{ xs: 1, md: 3 }}
            sx={{ p: { xs: 2, md: 2 } }}
          >
            <Grid
              item
              md={1}
              sx={{ display: { xs: "none", sm: "block" } }}
            ></Grid>
            <Grid item md={9} xs={12}>
              <TableContainer elevation={12} component={Paper}>
                <Table aria-label="simple table">
                  <TableHead>
                    <TableRow  sx={{
                      color: "#FFFFFF",
                      bgcolor:"#00adef",
                      fontWeight: "bold",
                      fontSize: {
                        lg: '24px',
                        xs: 'h5.fontSize',
                      },
                    }}
                    >
                      <TableCell> <Tooltip  title="Posición" placement="top" arrow>Posición</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Equipos" placement="top" arrow>Equipos</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Puntos" placement="top" arrow>Puntos</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Partidos Jugados" placement="top" arrow>PJ</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Partidos Ganados" placement="top" arrow>PG</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Partidos Empatados" placement="top" arrow>PE</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Partidos Perdidos" placement="top" arrow>PP</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Goles a Favor" placement="top" arrow>GF</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Goles en Contra" placement="top" arrow>GC</Tooltip></TableCell>
                      <TableCell><Tooltip  title="Diferencia de Goles" placement="top" arrow>DG</Tooltip></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {posicionesEquipos.map((item, key) => (
                      <TableRow
                        key={key}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                        style ={ key % 2? { background : "#fdffe0" }:{ background : "white" }}
                      >
                        <TableCell>{item.posicion}</TableCell>
                        <TableCell>{item.equipos.nombre}</TableCell>
                        <TableCell>{item.puntos}</TableCell>
                        <TableCell>{item.jugados}</TableCell>
                        <TableCell>{item.ganados}</TableCell>
                        <TableCell>{item.empate}</TableCell>
                        <TableCell>{item.perdidos}</TableCell>
                        <TableCell>{item.goles_favor}</TableCell>
                        <TableCell>{item.goles_contra}</TableCell>
                        <TableCell>{item.dif_goles}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        </Box>
      )}
    </>
  );
};
