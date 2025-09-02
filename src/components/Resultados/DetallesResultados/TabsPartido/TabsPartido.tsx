import { Box, Grid, Paper, Tab, Tabs } from "@mui/material";

import { useState } from "react";
import { AlineacionPartido } from "./AlineacionPartido";
import { EstadisticasPartido } from "./EstadisticasPartido";
import { NoticiasPartido } from "./NoticiasPartido";

export const TabsResultados = ({ Resultados }) => {
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  const handleTabChange = (e, tabIndex) => {
    setCurrentTabIndex(tabIndex);
  };
  return (
    <>
      {!Resultados
        ? "no llega Resultados"
        : Resultados.map((item, key) => (
            <Box key={key} sx={{ width: "100%", bgcolor: "background.paper" }}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  centered
                  value={currentTabIndex}
                  onChange={handleTabChange}
                  textColor="secondary"
                  indicatorColor="secondary"
                  aria-label="secondary tabs example"
                >
                  <Tab label="Noticias" />
                  <Tab label="Alineaciones" />
                  <Tab label="Estadisticas" />
                </Tabs>
              </Box>
              <Paper elevation={1} square={true}>
                {currentTabIndex === 0 && (
                  <Box sx={{ flexGrow: 1, pt: 6 }}>
                    <NoticiasPartido Noticias={Resultados} />
                  </Box>
                )}
                {currentTabIndex === 1 && (
                  <Box sx={{ flexGrow: 1, p: 3 }}>
                    <AlineacionPartido alineacion={Resultados} goles={item.goles} />
                  </Box>
                )}
                {currentTabIndex === 2 && (
                  <Box sx={{ flexGrow: 1, p: 3 }}>
                    <EstadisticasPartido />
                  </Box>
                )}
              </Paper>
            </Box>
          ))}
    </>
  );
};
