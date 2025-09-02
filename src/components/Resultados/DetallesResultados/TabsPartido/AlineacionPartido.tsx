import { Box, Grid, Paper, Typography } from "@mui/material";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import StyleRoundedIcon from "@mui/icons-material/StyleRounded";
import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded";
import { red, green, yellow } from "@mui/material/colors";

import Avatar from "@mui/material/Avatar";
import React from "react";
import IconButton from "@mui/material/IconButton";

export const AlineacionPartido = ({ alineacion, goles }) => {
  return (
    <>
      {!alineacion
        ? "no llega alineacion"
        : alineacion.map((item, key) => (
            <Grid
              key={key}
              container
              spacing={{ xs: 1, md: 3 }}
              sx={{ p: { xs: 2, md: 2 } }}
            >
              {/* JUGADORES TITULARES Y SUPLENTES DEL EQUIPO LOCAL */}
              <Grid item md={5} xs={12}>
                <Typography
                  variant="h5"
                  sx={{
                    px: { xs: 2, md: 2 },
                    textAlign: {
                      xs: "center",
                      md: "right",
                    },
                    //   color: "#fff",
                  }}
                >
                  {item.juego.equipo_local.nombre}
                </Typography>
                {/* --------------------------TITULARES DEL EQUIPO LOCAL------------------------------ */}
                <List
                  sx={{
                    width: "100%",
                    maxWidth: "auto",
                    bgcolor: "background.paper",
                  }}
                >
                  {item.estadisticas.titulares_eq_local.map(
                    (titEqLocal, id) => (
                      <>
                        <ListItem
                          key={id}
                          alignItems="flex-start"
                          secondaryAction={
                            <>
                              {/* ----------------GOLES TITULARES EQUIPO LOCAL---------------------------------------- */}
                              {titEqLocal.gol.length > 0 ? (
                                <Box sx={{ pb: 0, textAlign: "right" }}>
                                  <IconButton edge="start" aria-label="delete">
                                    <SportsSoccerIcon />
                                    {titEqLocal.gol.map((gol, id) => (
                                      <Typography
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.8rem",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({gol + "')" + "\u00A0"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                </Box>
                              ) : null}

                              {/* ----------------TARJETAS AMARILLAS, ROJAS Y CAMBIOS EN TITULARES EQUIPO LOCAL---------------------------------------- */}
                              <Box sx={{ pt: 0 }}>
                                {/* ----------------TARJETAS AMARILLAS  TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {titEqLocal.amarilla.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: yellow[500] }}
                                    />
                                    {titEqLocal.amarilla.map(
                                      (amarilla, ama) => (
                                        <Typography
                                          key={ama}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({amarilla + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TARJETAS ROJAS TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {titEqLocal.roja.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {titEqLocal.roja.map((roja, roj) => (
                                      <Typography
                                        key={roj}
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.5em",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({roja + "')"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TITULARES SALEN DE CAMBIO EN EL EQUIPO LOCAL---------------------------------------- */}
                                {titEqLocal.cambiosale.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <SwapVertRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {titEqLocal.cambiosale.map(
                                      (sale, cambsale) => (
                                        <Typography
                                          key={cambsale}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({sale + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                              </Box>
                            </>
                          }
                        >
                          {/* --------------------------NOMBRE JUGADOR DEL EQUIPO LOCAL------------------------------ */}

                          <ListItemAvatar>
                            <Avatar alt="Remy Sharp" src={titEqLocal.imagen} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography
                                component="span"
                                variant="body2"
                                color="text.primary"
                                sx={{
                                  textAlign: {
                                    xs: "auto",
                                    md: "right",
                                  },
                                  display: "inline",
                                  fontSize: {
                                    lg: "0.9rem",
                                    xs: "1rem",
                                  },
                                }}
                              >
                                {titEqLocal.nombre + " " + titEqLocal.apellidos}
                              </Typography>
                            }
                            secondary={
                              <React.Fragment>
                                <Typography
                                  component="span"
                                  variant="body2"
                                  color="text.primary"
                                  sx={{
                                    textAlign: {
                                      xs: "auto",
                                      md: "right",
                                    },
                                    display: "inline",
                                    fontSize: {
                                      lg: "auto",
                                      xs: "12px",
                                    },
                                  }}
                                >
                                  {titEqLocal.posicion}
                                </Typography>
                              </React.Fragment>
                            }
                          />
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </>
                    )
                  )}
                </List>

                <Typography
                  variant="h5"
                  sx={{
                    px: { xs: 0, md: 12 },
                    pt: { xs: 0, md: 4 },
                    textAlign: {
                      xs: "center",
                      md: "right",
                    },
                    //   color: "#fff",
                  }}
                >
                  Suplentes
                </Typography>
                {/* --------------------------SUPLENTES DEL EQUIPO LOCAL------------------------------ */}

                <List
                  sx={{
                    width: "100%",
                    maxWidth: "auto",
                    bgcolor: "background.paper",
                  }}
                >
                  {/* ----------------SUPLENTES SUPLENTE EQUIPO LOCAL---------------------------------------- */}
                  {item.estadisticas.suplentes_eq_local.map(
                    (suplEqLocal, id) => (
                      <>
                        <ListItem
                          alignItems="flex-start"
                          secondaryAction={
                            <>
                              {/* ----------------GOLES SUPLENTES EQUIPO LOCAL---------------------------------------- */}
                              {suplEqLocal.gol.length > 0 ? (
                                <Box sx={{ pb: 0, textAlign: "right" }}>
                                  <IconButton edge="start" aria-label="delete">
                                    <SportsSoccerIcon />
                                    {suplEqLocal.gol.map((gol, id) => (
                                      <Typography
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.8rem",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({gol + "')" + "\u00A0"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                </Box>
                              ) : null}
                              {/* ----------------TARJETAS AMARILLAS, ROJAS Y CAMBIOS EN SUPLENTES EQUIPO LOCAL---------------------------------------- */}
                              <Box sx={{ pt: 0 }}>
                                {/* ----------------TARJETAS AMARILLAS  TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {suplEqLocal.amarilla.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: yellow[500] }}
                                    />
                                    {suplEqLocal.amarilla.map(
                                      (amarilla, ama) => (
                                        <Typography
                                          key={ama}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({amarilla + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TARJETAS ROJAS TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {suplEqLocal.roja.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {suplEqLocal.roja.map((roja, roj) => (
                                      <Typography
                                        key={roj}
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.5em",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({roja + "')"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TITULARES SALEN DE CAMBIO EN EL EQUIPO LOCAL---------------------------------------- */}
                                {suplEqLocal.cambioentra.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <SwapVertRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {suplEqLocal.cambioentra.map(
                                      (sale, cambsale) => (
                                        <Typography
                                          key={cambsale}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({sale + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                              </Box>
                            </>
                          }
                        >
                          <ListItemAvatar>
                            <Avatar alt="Remy Sharp" src={suplEqLocal.imagen} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography
                                component="span"
                                variant="body2"
                                color="text.primary"
                                sx={{
                                  textAlign: {
                                    xs: "auto",
                                    md: "right",
                                  },
                                  display: "inline",
                                  fontSize: {
                                    lg: "0.9rem",
                                    xs: "1rem",
                                  },
                                }}
                              >
                                {suplEqLocal.nombre +
                                  " " +
                                  suplEqLocal.apellidos}
                              </Typography>
                            }
                            secondary={
                              <React.Fragment>
                                <Typography
                                  component="span"
                                  variant="body2"
                                  color="text.primary"
                                  sx={{
                                    textAlign: {
                                      xs: "auto",
                                      md: "right",
                                    },
                                    display: "inline",
                                    fontSize: {
                                      lg: "auto",
                                      xs: "auto",
                                    },
                                  }}
                                >
                                  {suplEqLocal.posicion}
                                </Typography>
                              </React.Fragment>
                            }
                          />
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </>
                    )
                  )}
                </List>
              </Grid>
              {/* GOLES DE LOS DOS EQUIPOS RESULTADO FINAL */}
              <Grid
                item
                md={2}
                sx={{
                  display: { xs: "none", sm: "block" },
                  textAlign: "center",
                  //   color: "#fff",

                  // bgcolor: "#37003c",
                  fontWeight: {
                    md: "bold",
                  },
                  fontSize: {
                    color: "#fff",
                    md: "h3.fontSize",
                    xs: "25px",
                  },
                }}
              ></Grid>
              {/* JUGADORES TITULARES Y SUPLENTES DEL EQUIPO VISITANTE */}
              <Grid item md={5} xs={12}>
                <Typography
                  variant="h5"
                  sx={{
                    textAlign: {
                      xs: "center",
                      md: "left",
                    },
                    //   color: "#fff",
                  }}
                >
                  {item.juego.equipo_visitante.nombre}
                </Typography>
                {/* --------------------------TITULARES DEL EQUIPO VISITANTE------------------------------ */}
                <List
                  sx={{
                    width: "100%",
                    maxWidth: "auto",
                    bgcolor: "background.paper",
                  }}
                >
                  {item.estadisticas.titulares_eq_visit.map(
                    (titEqVisit, id) => (
                      <>
                        <ListItem
                          key={id}
                          alignItems="flex-start"
                          secondaryAction={
                            <>
                              {/* ----------------GOLES TITULARES EQUIPO LOCAL---------------------------------------- */}
                              {titEqVisit.gol.length > 0 ? (
                                <Box sx={{ pb: 0, textAlign: "right" }}>
                                  <IconButton edge="start" aria-label="delete">
                                    <SportsSoccerIcon />
                                    {titEqVisit.gol.map((gol, id) => (
                                      <Typography
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.8rem",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({gol + "')" + "\u00A0"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                </Box>
                              ) : null}

                              {/* ----------------TARJETAS AMARILLAS, ROJAS Y CAMBIOS EN TITULARES EQUIPO VISITANTE---------------------------------------- */}
                              <Box sx={{ pt: 0 }}>
                                {/* ----------------TARJETAS AMARILLAS  TITULARES EQUIPO VISITANTE---------------------------------------- */}
                                {titEqVisit.amarilla.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: yellow[500] }}
                                    />
                                    {titEqVisit.amarilla.map(
                                      (amarilla, ama) => (
                                        <Typography
                                          key={ama}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({amarilla + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TARJETAS ROJAS TITULARES EQUIPO VISITANTE---------------------------------------- */}
                                {titEqVisit.roja.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {titEqVisit.roja.map((roja, roj) => (
                                      <Typography
                                        key={roj}
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.5em",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({roja + "')"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TITULARES SALEN DE CAMBIO EN EL EQUIPO VISITANTE---------------------------------------- */}
                                {titEqVisit.cambiosale.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <SwapVertRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {titEqVisit.cambiosale.map(
                                      (sale, cambsale) => (
                                        <Typography
                                          key={cambsale}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({sale + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                              </Box>
                            </>
                          }
                        >
                          {/* --------------------------NOMBRE JUGADOR DEL EQUIPO VISITANTE------------------------------ */}

                          <ListItemAvatar>
                            <Avatar alt="Remy Sharp" src={titEqVisit.imagen} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography
                                component="span"
                                variant="body2"
                                color="text.primary"
                                sx={{
                                  textAlign: {
                                    xs: "auto",
                                    md: "right",
                                  },
                                  display: "inline",
                                  fontSize: {
                                    lg: "0.9rem",
                                    xs: "1rem",
                                  },
                                }}
                              >
                                {titEqVisit.nombre + " " + titEqVisit.apellidos}
                              </Typography>
                            }
                            secondary={
                              <React.Fragment>
                                <Typography
                                  component="span"
                                  variant="body2"
                                  color="text.primary"
                                  sx={{
                                    textAlign: {
                                      xs: "auto",
                                      md: "right",
                                    },
                                    display: "inline",
                                    fontSize: {
                                      lg: "auto",
                                      xs: "12px",
                                    },
                                  }}
                                >
                                  {titEqVisit.posicion}
                                </Typography>
                              </React.Fragment>
                            }
                          />
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </>
                    )
                  )}
                </List>
                <Typography
                  variant="h5"
                  sx={{
                    // px: { xs: 0, md: 1 },
                    pt: { xs: 0, md: 4 },
                    textAlign: {
                      xs: "center",
                      md: "left",
                    },
                    //   color: "#fff",
                  }}
                >
                  Suplentes
                </Typography>
                {/* ----------------SUPLENTES SUPLENTE EQUIPO VISITANTE---------------------------------------- */}

                <List
                  sx={{
                    width: "100%",
                    maxWidth: "auto",
                    bgcolor: "background.paper",
                  }}
                >
                  {item.estadisticas.suplentes_eq_visit.map(
                    (suplEqVisit, id) => (
                      <>
                        <ListItem
                          alignItems="flex-start"
                          secondaryAction={
                            <>
                              {/* ----------------GOLES SUPLENTES EQUIPO LOCAL---------------------------------------- */}
                              {suplEqVisit.gol.length > 0 ? (
                                <Box sx={{ pb: 0, textAlign: "right" }}>
                                  <IconButton edge="start" aria-label="delete">
                                    <SportsSoccerIcon />
                                    {suplEqVisit.gol.map((gol, id) => (
                                      <Typography
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.8rem",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({gol + "')" + "\u00A0"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                </Box>
                              ) : null}
                              {/* ----------------TARJETAS AMARILLAS, ROJAS Y CAMBIOS EN SUPLENTES EQUIPO LOCAL---------------------------------------- */}
                              <Box sx={{ pt: 0 }}>
                                {/* ----------------TARJETAS AMARILLAS  TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {suplEqVisit.amarilla.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: yellow[500] }}
                                    />
                                    {suplEqVisit.amarilla.map(
                                      (amarilla, ama) => (
                                        <Typography
                                          key={ama}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({amarilla + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TARJETAS ROJAS TITULARES EQUIPO LOCAL---------------------------------------- */}
                                {suplEqVisit.roja.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <StyleRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {suplEqVisit.roja.map((roja, roj) => (
                                      <Typography
                                        key={roj}
                                        component="span"
                                        color="#000"
                                        sx={{
                                          display: "inline",
                                          fontSize: {
                                            lg: "0.5em",
                                            xs: "0.8rem",
                                          },
                                        }}
                                      >
                                        ({roja + "')"}
                                      </Typography>
                                    ))}
                                  </IconButton>
                                ) : null}
                                {/* ----------------TITULARES SALEN DE CAMBIO EN EL EQUIPO LOCAL---------------------------------------- */}
                                {suplEqVisit.cambioentra.length > 0 ? (
                                  <IconButton edge="start" aria-label="delete">
                                    <SwapVertRoundedIcon
                                      sx={{ color: red[500] }}
                                    />
                                    {suplEqVisit.cambioentra.map(
                                      (sale, cambsale) => (
                                        <Typography
                                          key={cambsale}
                                          component="span"
                                          color="#000"
                                          sx={{
                                            display: "inline",
                                            fontSize: {
                                              lg: "0.5em",
                                              xs: "0.8rem",
                                            },
                                          }}
                                        >
                                          ({sale + "')"}
                                        </Typography>
                                      )
                                    )}
                                  </IconButton>
                                ) : null}
                              </Box>
                            </>
                          }
                        >
                          <ListItemAvatar>
                            <Avatar alt="Remy Sharp" src={suplEqVisit.imagen} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography
                                component="span"
                                variant="body2"
                                color="text.primary"
                                sx={{
                                  textAlign: {
                                    xs: "auto",
                                    md: "right",
                                  },
                                  display: "inline",
                                  fontSize: {
                                    lg: "0.9rem",
                                    xs: "1rem",
                                  },
                                }}
                              >
                                {suplEqVisit.nombre +
                                  " " +
                                  suplEqVisit.apellidos}
                              </Typography>
                            }
                            secondary={
                              <React.Fragment>
                                <Typography
                                  component="span"
                                  variant="body2"
                                  color="text.primary"
                                  sx={{
                                    textAlign: {
                                      xs: "auto",
                                      md: "right",
                                    },
                                    display: "inline",
                                    fontSize: {
                                      lg: "auto",
                                      xs: "auto",
                                    },
                                  }}
                                >
                                  {suplEqVisit.posicion}
                                </Typography>
                              </React.Fragment>
                            }
                          />
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </>
                    )
                  )}
                </List>
              </Grid>
            </Grid>
          ))}
    </>
  );
};
