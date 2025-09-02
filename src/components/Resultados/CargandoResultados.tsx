import { Skeleton, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

export const CargandoResultados = () => {
  return (
    <>
      <Grid container spacing={2} padding={{ xs: 1, md: 2 }}>
        <Grid item md={12} xs={12}>
          <Skeleton variant="rounded" sx={{ fontSize: "1rem" }} />
        </Grid>
        <Grid item md={5} xs={4}>
          <Skeleton variant="rounded" width={"auto"} height={60} />
        </Grid>
        <Grid item md={2} xs={3}>
          <Skeleton variant="rounded" width={"auto"} height={100} />
        </Grid>
        <Grid item md={5} xs={5}>
          <Skeleton variant="rounded" width={"auto"} height={60} />
        </Grid>
        <Grid item md={12} xs sx={{ p: { xs: 1, md: 2 } }}>
          <Box sx={{ width: "auto",  my: {xs:2}}}>
            <Stack spacing={1}>
              <Skeleton variant="rounded" width={"auto"} height={160} />
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

// <Box sx={{ width: 210, marginRight: 0.5, my: 5 }}>
// <Stack spacing={1}>
//  For variant="text", adjust the height via font-size */}
//  <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
//  For other variants, adjust the size with `width` and `height` */}
//  <Skeleton variant="circular" width={40} height={40} />
// <Skeleton variant="rectangular" width={210} height={60} />
// <Skeleton variant="rounded" width={210} height={60} />
//  </Stack>
// </Box>
