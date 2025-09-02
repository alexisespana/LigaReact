import {
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
// import { useCallback,useState } from "react";

export const OtrosResultados = ({
  seleccionado,
  incrementar,
  otrosResultados,
  jornada,
  ChangeJornada,
}) => {

  return (
    <>
      {!otrosResultados ? (
        "no llega posicionesEquipos"
      ) : (
        <Box sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
          <Paper
            elevation={0}
            sx={{ width: "100%", color: "#000", bgcolor: "#00adef" }}
          >
            <ListItemText
              primary={otrosResultados[0].jornada.categoria.nombre}
              primaryTypographyProps={{
                fontWeight: "medium",
                fontSize: {
                  lg: "24px",
                  xs: "auto",
                },
              }}
            />
            <ListItemText
              primary={otrosResultados[0].jornada.nombre}
              primaryTypographyProps={{
                color: "red",
                fontWeight: "medium",
                variant: "body2",
              }}
            />

            <List
              component="nav"
              aria-label="secondary mailbox folder"
              sx={{
                width: "100%",
                maxWidth: 360,
                bgcolor: "background.paper",
                position: "relative",
                overflow: "auto",
                maxHeight: "auto",
                "& ul": { padding: 0 },
              }}
            >
              <FormControl variant="standard" sx={{ m: 1, minWidth: 150 }}>
                <InputLabel id="demo-simple-select-standard-label">
                  Jornada
                </InputLabel>
                <Select
                  labelId="demo-simple-select-standard-label"
                  id="demo-simple-select-standard"
                  value={otrosResultados[0].jornada.id || ""}
                  defaultValue={otrosResultados[0].jornada.id || ""}
                  onChange={ChangeJornada}
                  label="Jornada"
                >
                  {jornada.map((jornad, idss) => (
                    <MenuItem key={idss} value={jornad.id}>
                      {jornad.nombre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {otrosResultados.map((item, key) => (
                <ListItemButton
                  key={key}
                  selected={seleccionado === item.id}
                  onClick={() => incrementar(item.id)}
                >
                  {/* <Link href={`/Resultado/${item.id}`} underline="none"> */}
                  <ListItemText
                    primary={
                      item.equipo_local.nombre +
                      " " +
                      item.resultado.goles_local +
                      " - " +
                      item.resultado.goles_visitante +
                      " " +
                      item.equipo_visitante.nombre
                    }
                  />
                  {/* </Link> */}
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Box>
      )}
    </>
  );
};
