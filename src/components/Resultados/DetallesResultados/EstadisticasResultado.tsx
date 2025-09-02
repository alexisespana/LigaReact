import { Grid, Typography } from "@mui/material";
import { GolesResultado } from "./GolesResultado";
import { TabsResultados } from "./TabsPartido/TabsPartido";
import SportsIcon from "@mui/icons-material/Sports";
import StadiumIcon from "@mui/icons-material/Stadium";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import TimelineResultados from "./TimelineResultados/TimelineResultados";
import { Diversity3 } from "@mui/icons-material";

export const EstadisticasResultado = ({ Resultado }) => {
  // console.log(Resultado);

  return (
    <>
      {!Resultado
        ? "no llega Resultado"
        : Resultado.map((item, key) => (
            <div key={key}>
              <Grid container spacing={2} padding={{ xs: 1, md: 2 }}>
                <Grid
                  item
                  md={12}
                  xs={12}
                  sx={{
                    textAlign: {
                      xs: "center",
                      md: "center",
                    },
                    //   color: "#fff",
                  }}
                >
                  <Typography
                    sx={{
                      // paddingX: { md: "4%", xs: "0" },
                      // paddingTop: { md: "5%", xs: "0" },
                      // fontWeight: "bold",
                      fontSize: {
                        lg: "12px",
                        xs: "auto",
                      },
                    }}
                  >
                    <SportsIcon />
                    Arbitro: {item.juego.arbitro.nombre} / <WatchLaterIcon />
                    Hora: {item.juego.hora} / <StadiumIcon />
                    Estadio: {item.juego.sede.nombre}
                  </Typography>
                </Grid>
                <Grid
                  item
                  md={5}
                  xs={4}
                  sx={{
                    textAlign: {
                      xs: "center",
                      md: "right",
                    },
                    //   color: "#fff",
                    bgcolor: item.juego.equipo_local.color,
                  }}
                >
                  <Typography
                    sx={{
                      paddingX: { md: "4%", xs: "0" },
                      paddingTop: { md: "5%", xs: "0" },
                      fontWeight: "bold",
                      color: item.juego.equipo_local.color_text,
                      fontSize: {
                        lg: "24px",
                        xs: "auto",
                      },
                    }}
                  >
                    {item.juego.equipo_local.nombre}
                  </Typography>
                </Grid>
                {/* GOLES DE LOS DOS EQUIPOS RESULTADO FINAL */}
                <Grid
                  item
                  md={2}
                  xs={3}
                  sx={{
                    textAlign: "center",
                    //   color: "#fff",

                    bgcolor: "#37003c",
                    fontWeight: {
                      md: "bold",
                    },
                    fontSize: {
                      color: "#fff",
                      md: "h3.fontSize",
                      xs: "25px",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      paddingX: { md: "4%", xs: "0" },
                      paddingTop: { md: "5%", xs: "0" },
                      fontWeight: "bold",
                      fontSize: {
                        lg: "24px",
                        xs: "auto",
                      },
                    }}
                  >
                    {item.goles_local} - {item.goles_visitante}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: {
                        color: "#fff",
                        md: "14px",
                        xs: "0px",
                      },
                      fontWeight: {
                        md: "bold",
                        xs: "bold",
                      },
                    }}
                  >
                    final de partido
                  </Typography>
                </Grid>

                {/* NOMBRE EQUIPO VIITANTE */}
                <Grid
                  item
                  md={5}
                  xs={5}
                  sx={{
                    textAlign: {
                      xs: "justify",
                      md: "left",
                    },
                    //   color: "#fff",
                    bgcolor: item.juego.equipo_visitante.color,
                    fontWeight: "bold",
                    //   fontSize: {
                    //     lg: "24px",
                    //     xs: "h5.fontSize",
                    //   },
                  }}
                >
                  <Typography
                    sx={{
                      paddingX: { md: "4%", xs: "0" },
                      paddingTop: { md: "5%", xs: "0" },
                      fontWeight: "bold",
                      color: item.juego.equipo_visitante.color_text,
                      fontSize: {
                        lg: "24px",
                        xs: "auto",
                      },
                    }}
                  >
                    {item.juego.equipo_visitante.nombre}
                  </Typography>
                </Grid>

                {/* GOLEADORES DEL PARTIDO */}
                <GolesResultado
                  golesEqLocal={item.estadisticas.goles_eq_local}
                  min_goles_eq_local={item.estadisticas.min_goles_eq_local}
                  golesEqVisit={item.estadisticas.goles_eq_visit}
                  min_goles_eq_visit={item.estadisticas.min_goles_eq_visit}
                />
              </Grid>
              {/* TIMELINE */}
              {/* <Grid item >
                <TimelineResultados />
              </Grid> */}

              <Grid container spacing={2} padding={2}>
                <TabsResultados Resultados={Resultado} />
              </Grid>
            </div>
          ))}
    </>
  );
};
