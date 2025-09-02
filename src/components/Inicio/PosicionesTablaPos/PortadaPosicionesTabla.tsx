import {
    Box,
    Paper,
    Table,
    TableBody,
    TableContainer,
    TableHead,
    TableRow,
  } from "@mui/material";
  import { styled } from '@mui/material/styles';
  import TableCell, { tableCellClasses } from '@mui/material/TableCell';


  
export const PortadaPosicionesTabla = ({posicionesEquipos}) => {
  return (
    <>

<Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
         
        },
      }}
    >
    
      {!posicionesEquipos ? (
        "no llega posicionesEquipos"
      ) : (
        <TableContainer component={Paper} elevation={12}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
            <TableRow>
              <TableCell align="center" colSpan={4} sx={{
                      color: "#fff",
                      bgcolor:"#00adef",
                      fontWeight: "bold",
                      fontSize: {
                        lg: '24px',
                        xs: 'h5.fontSize',
                      },
                    }}>
                Posiciones
              </TableCell>
              
            </TableRow>
              <TableRow>
                <TableCell>Post</TableCell>
                <TableCell>Equipos</TableCell>
                <TableCell>PJ</TableCell>
                <TableCell>Pts</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {posicionesEquipos.map((item, key) => (
                <TableRow
                  key={key}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>{item.posicion}</TableCell>
                  <TableCell>{item.equipos.nombre}</TableCell>
                  <TableCell>{item.jugados}</TableCell>
                  <TableCell>{item.puntos}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      </Box>
    </>
  )
}
