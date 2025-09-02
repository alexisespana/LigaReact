import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { experimentalStyled as styled } from "@mui/material/styles";
import { Posiciones } from "./Posiciones";

import Tooltip from "@mui/material/Tooltip";

import { TablaPosicionesHooks } from "../../Hooks/TablaPosicionesHooks";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export const TablasPosiciones = () => {
  const { posicionesEquipos, categoria } = TablaPosicionesHooks();
  // console.log(posicionesEquipos);

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3}>
          {!posicionesEquipos
            ? "no llega posicionesEquipos"
            : posicionesEquipos.map((item, key) => (
                <Grid item xs={12} md={6}>
                  {categoria.map((catg) =>
                    catg.id === item.categoria? (
                      <Typography py={3} sx={{
                        color: "#000",
                        bgcolor: "#E0E0E0",
                        fontWeight: "bold",
                        textAlign:"center",
                        fontSize: {
                          lg: "15px",
                          xs: "h5.fontSize",
                        },
                      }}>

                        {catg.nombre } 
                      </Typography>
                    ) : null
                  )}
                  <Posiciones equipos={item.equipos}></Posiciones>
                </Grid>
              ))}
        </Grid>
      </Box>
    </>
  );
};
