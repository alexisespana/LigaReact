import { NoticiasJornadaHooks } from "../../Hooks/NoticiasJornadaHooks";

import { ResultadosJuegosHooks } from "../../Hooks/ResultadosJuegosHooks";
import { TablaPosicionesHooks } from "../../Hooks/TablaPosicionesHooks";
import { TablaGoleadoresHooks } from "../../Hooks/TablaGoleadoresHooks";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Divider, Grid } from "@mui/material";

import {
  Portada,
  PortadaPosicionesTabla,
  PortadaResultados,
  PortadaTablaGoleadores,
  JugadorSemana,
} from "../Inicio/";
export const Inicio = () => {
  const { noticiasJornada, jugadorSemana } = NoticiasJornadaHooks();
  const { ResultadosJornada } = ResultadosJuegosHooks();
  const { posicionesEquipos } = TablaPosicionesHooks();
  const { goleadores } = TablaGoleadoresHooks();

  // console.log(jugadorSemana);

  return (
    <>
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 8, md: 12 }}
      >
        <Grid item xs>
          {!noticiasJornada ? (
            "no llega noticiasJornada"
          ) : (
            <Portada noticiasJornada={noticiasJornada} />
          )}
        </Grid>
        <Grid item xs={3} sx={{ display: { xs: "none", sm: "block" } }}>
          <PortadaPosicionesTabla posicionesEquipos={posicionesEquipos} />
          <Divider  style={{ paddingTop: 12, paddingBottom: 12 }} />
          <PortadaTablaGoleadores goleadores={goleadores} />
          <Divider  style={{ paddingTop: 12, paddingBottom: 12 }} />

          <JugadorSemana jugadorSemana={jugadorSemana} />
        </Grid>
        <Grid item xs={9}>
          <PortadaResultados ResultadosJornada={ResultadosJornada} />
        </Grid>

        <Grid item xs={3}></Grid>
      </Grid>
    </>
  );
};
