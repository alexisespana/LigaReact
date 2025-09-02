import { useEffect, useState } from "react"
import { getResultados } from "../Api/BaseApi";

export const ResultadosJuegosHooks = (idJornada) => {

    const [resultados, setResultados] = useState({
        ResultadosJornada: null,
        otrosResultados: null,
        jornada: null,
        isLoading: false,
        hasError: null,
    });
    const resultadosJornada = async () => {
        setResultados({
            ...resultados, isLoading: true,
        });

        const data = await getResultados(idJornada);
        // console.log(data);

        setResultados({
            ResultadosJornada :data[0],
            otrosResultados :data[1],
            jornada :data[2],
            isLoading : false,
            hasError : null
        });
    }
    useEffect(() => {
      resultadosJornada();
    }, [idJornada])

    // console.log(resultados.ResultadosJornada);
    
    return {
        ResultadosJornada :resultados.ResultadosJornada,
        otrosResultados :resultados.otrosResultados,
        jornada :resultados.jornada,
        isLoading : resultados.isLoading,
        hasError : resultados.hasError
    }


}
