import {
  Box,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import TableCell from "@mui/material/TableCell";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import SportsIcon from "@mui/icons-material/Sports";
import StadiumIcon from "@mui/icons-material/Stadium";
import Link from "@mui/material/Link";

import { ResultadosCategoriaHooks } from "../../Hooks/ResultadosCategoriaHooks";
import { useState, useCallback } from "react";
import { useParams } from "react-router-dom";

export const Resultados = () => {
  let { id } = useParams();

  const [categorias] = useState(id);
  const [jornadas, setJornadas] = useState("");
  const Jornada = useCallback((e) => {
    setJornadas(e.target.value);
  }, []);
  // const Resultcategoria = useCallback((e) => {
  //   setCategoria(e.target.value);
  //   // setJornadas(e.target.value);
  // }, []);

  //  alert(jornadas+' '+categorias);

  const { categoria, fecha, resultados } = ResultadosCategoriaHooks(
    jornadas,
    categorias
  );

  return (
    <>
      <Box>
        {!categoria ? (
          "no llega Resultados de la Jornada"
        ) : (
          <>
            {/* <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="demo-simple-select-standard-label">
                Categoria
              </InputLabel>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={categorias || ""}
                onChange={Resultcategoria}
                label="Categoria"
              >
                {categoria.map((cate, ids) => (
                  <MenuItem key={ids} value={cate.id}>
                    {cate.nombre}{" "}
                  </MenuItem>
                ))}
              </Select>
            </FormControl> */}
            <Grid
              container
              spacing={{ xs: 2, md: 12 }}
              columns={{ xs: 4, sm: 8, md: 12 }}
            >
              <Grid item xs={3}>
               
              </Grid>
              <Grid item xs={5}>
                <Typography
                  component="h2"
                  variant="h4"
                  sx={{
                    color: "#000",
                    // bgcolor: "#00adef",
                    fontWeight: "bold",
                    fontSize: {
                      lg: "h4.fontSize",
                      xs: "h5.fontSize",
                    },
                  }}
                >
                  Resultados de la {resultados[0].jornada.categoria.nombre}
                </Typography>
                <Typography
                  component="h2"
                  variant="h4"
                  sx={{
                    color: "#A0A0A0",
                    // bgcolor: "#00adef",
                    fontWeight: "bold",
                    fontSize: {
                      lg: "h6.fontSize",
                      xs: "h6.fontSize",
                    },
                  }}
                >
                  Jornada: {resultados[0].jornada.nombre}
                </Typography>
              </Grid>
              
            </Grid>
            <FormControl variant="standard" sx={{ m: 1, minWidth: 150 }}>
              <InputLabel id="demo-simple-select-standard-label">
                Jornada
              </InputLabel>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={resultados[0].jornada.id || ""}
                defaultValue={resultados[0].jornada.id || ""}
                onChange={Jornada}
                label="Jornada"
              >
                {fecha.map((jornada, idss) => (
                  <MenuItem key={idss} value={jornada.id}>
                    {jornada.nombre}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TableContainer component={Paper} elevation={12}>
              <Table stickyHeader aria-label="sticky table">
                <TableBody>
                  {resultados.map((item, key) => (
                    <TableRow hover sx={{ cursor: "pointer" }} key={key}>
                      {/* <Link href={`/Resultado/${item.id}`} underline="none"> */}
                      <TableCell>
                        {item.equipo_local.nombre} {item.resultado.goles_local}{" "}
                        - {item.resultado.goles_visitante}{" "}
                        {item.equipo_visitante.nombre}
                      </TableCell>

                      <TableCell>
                        <SportsIcon /> {item.arbitro.nombre} / Estadio:
                        <StadiumIcon /> {item.sede.nombre}
                      </TableCell>
                      <TableCell>
                        <Link href={`/Resultado/${item.id}`} underline="none">
                          <ArrowRightAltIcon />
                        </Link>
                      </TableCell>
                      {/* </Link> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Box>
    </>
  );
};

// ResultadosJornadaCategoria.map((item, key) => (
//   <Grid
//     item
//     xs
//     md={12}
//     key={key}
//     style={{ paddingTop: 12, paddingBottom: 12 }}
//   >
//     <CardActionArea component="a" href="#">
//       <Card sx={{ display: "flex" }}>
//         <CardContent sx={{ flex: 1 }}>
//           <Typography component="h2" variant="h5">
//             {item.reportaje.titulo}
//           </Typography>

//           <Typography variant="subtitle1" color="primary">
//             Continue reading...
//           </Typography>
//         </CardContent>
//         <CardMedia
//           component="img"
//           sx={{ width: 160, display: { xs: "none", sm: "block" } }}
//           image={item.reportaje.img_principal}
//           alt={item.reportaje.titulo}
//         />
//       </Card>
//     </CardActionArea>
//   </Grid>
// ))}
