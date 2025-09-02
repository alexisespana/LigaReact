import { useEffect, useState } from "react"
import { TablasPosiciones } from "../Api/BaseApi";

export const TablaPosicionesHooks = () => {

    const [posiciones, setPosiciones] = useState({
        posicionesEquipos: null,
        isLoading: false,
        hasError: null,
    });

    const TablaPosiciones = async () => {
        setPosiciones({
            ...posiciones, isLoading: true,
        });

        const data = await TablasPosiciones();
        setPosiciones({
            categoria: data[1],
            posicionesEquipos: data[0],
            isLoading: false,
            hasError: null
        });
    }
    useEffect(() => {
        TablaPosiciones();

    }, [])

    // console.log(posiciones);

    return {
        categoria: posiciones.categoria,
        posicionesEquipos: posiciones.posicionesEquipos,
        isLoading : posiciones.isLoading,
        hasError : posiciones.hasError
    }

}
