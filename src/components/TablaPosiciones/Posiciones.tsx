import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";

export const Posiciones = ({ equipos }) => {

  return (
    <>
      {!equipos ? (
        "no llega posicionesEquipos"
      ) : (
        <TableContainer elevation={12} component={Paper}>
          <Table size="small" aria-label="a dense table">
            <TableHead>
              <TableRow
                sx={{
                  color: "#000",
                  bgcolor: "#e0e0e0",
                  fontWeight: "bold",
                  textAlign:"center",
                  fontSize: {
                    lg: "24px",
                    xs: "h5.fontSize",
                  },
                }}
                
              >
                <TableCell>
                  <Tooltip title="Equipos" placement="top" arrow>
                    Equipos
                  </Tooltip>
                </TableCell>
                <TableCell >
                  <Tooltip title="Puntos" placement="top" arrow>
                    Pts
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Partidos Jugados" placement="top" arrow>
                    PJ
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Partidos Ganados" placement="top" arrow>
                    PG
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Partidos Empatados" placement="top" arrow>
                    PE
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Partidos Perdidos" placement="top" arrow>
                    PP
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Goles a Favor" placement="top" arrow>
                    GF
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Goles en Contra" placement="top" arrow>
                    GC
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Tooltip title="Diferencia de Goles" placement="top" arrow>
                    DG
                  </Tooltip>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {equipos.map((item, key) => (
                <TableRow
                  key={key}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell
                    style={
                      key < 2
                        ? { background: "#69f0ae" }
                        : { background: "#ff8a80" }
                    }
                  >
                    {item.posicion} {item.equipos.nombre}
                  </TableCell>
                  <TableCell align="center">{item.puntos}</TableCell>
                  <TableCell align="center">{item.jugados}</TableCell>
                  <TableCell align="center">{item.ganados}</TableCell>
                  <TableCell align="center">{item.empate}</TableCell>
                  <TableCell align="center">{item.perdidos}</TableCell>
                  <TableCell align="center">{item.goles_favor}</TableCell>
                  <TableCell align="center">{item.goles_contra}</TableCell>
                  <TableCell align="center">{item.dif_goles}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
};
