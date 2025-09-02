import { useEffect, useState } from "react"
import { getTablaGoleadores } from "../api/baseApi";

export const TablaGoleadoresHooks = () => {
    const [goleadores, setGoleadores] = useState({
        goleadores: null,
        isLoading: false,
        hasError: null,
    });

    const TablaGoleo= async () => {
        setGoleadores({
            ...goleadores, isLoading: true,
        });
        const data = await getTablaGoleadores();
        setGoleadores({
            goleadores: data,
            isLoading: false,
            hasError: null,
        });
    }

    useEffect(() => {
        TablaGoleo();

    }, []);

    // console.log(Goleadores);


    return {
        goleadores: goleadores.goleadores,
        isLoading: goleadores.isLoading,
        hasError: goleadores.hasError,
    }

}

