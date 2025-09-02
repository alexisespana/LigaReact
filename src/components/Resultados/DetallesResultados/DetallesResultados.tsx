import { Box, Grid, Paper } from "@mui/material";
import { ResultadosJuegosHooks } from "../../../Hooks/ResultadosJuegosHooks";
import { ResultadosCategoriaHooks } from "../../../Hooks/ResultadosCategoriaHooks";

import { useParams } from "react-router-dom";
import { OtrosResultados } from "./OtrosResultados";
import { EstadisticasResultado } from "./EstadisticasResultado";
import { useCallback, useState } from "react";
import { CargandoResultados } from "../CargandoResultados";

export const DetallesResultados = () => {
  let { id } = useParams();

  const [valor, setValor] = useState(id);
  const [jornadasCateg, setJornadas] = useState("");

  const incrementar = useCallback((num) => {
    setValor(num);
  }, []);

  const ChangeJornada = useCallback((e) => {
    setJornadas(e.target.value);
  }, []);

  // alert(jornadasCateg);

  const { ResultadosJornada, otrosResultados, jornada, isLoading } =
    ResultadosJuegosHooks(valor);
  const {} = ResultadosCategoriaHooks(jornadasCateg, "");

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Paper elevation={12} square={false}>
          <Grid
            container
            spacing={{ xs: 1, md: 3 }}
            sx={{ p: { xs: 2, md: 2 } }}
          >
            {!ResultadosJornada ? (
              "no llega DetallesResultados"
            ) : (
              <>
                <Grid item md={3} xs={12}>
                  <Paper elevation={6}>
                    <OtrosResultados
                      seleccionado={valor}
                      incrementar={incrementar}
                      otrosResultados={otrosResultados}
                      jornada={jornada}
                      ChangeJornada={ChangeJornada} // FUNCION PARA CAMBIAR DE JORNADA
                    />
                  </Paper>
                </Grid>
                <Grid item md={9} xs>
                  <Paper elevation={12} sx={{ p: { xs: 2, md: 2 } }}>
                    {isLoading ? (
                      <CargandoResultados />
                    ) : (
                      <EstadisticasResultado Resultado={ResultadosJornada} />
                    )}
                  </Paper>
                </Grid>
              </>
            )}
          </Grid>
        </Paper>
      </Box>
    </>
  );
};
