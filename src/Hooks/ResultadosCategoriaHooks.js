import { useEffect, useState } from "react"
import { getResultadosCategoria } from "../Api/BaseApi";

export const ResultadosCategoriaHooks = (idJornada,idCategoria) => {

// alert(idJornada);
    const [resultados, setResultados] = useState({
        categoria: null,
        fecha: null,
        resultados: null,
        isLoading: false,
        hasError: null,
    });
    const resultadosJornadaCategoria = async () => {
        setResultados({
            ...resultados, isLoading: true,
        });

        const data = await getResultadosCategoria(idCategoria,idJornada);
// console.log(data);
        setResultados({
            categoria :data[1],
            fecha :data[2],
            resultados :data[0],
            isLoading : false,
            hasError : null
        });
    }
    useEffect(() => {
      resultadosJornadaCategoria();
    }, [idCategoria,idJornada])

    // console.log(resultados.ResultadosJornadaCategoria);
    
    return {
        categoria :resultados.categoria,
        fecha :resultados.fecha,
        resultados :resultados.resultados,
        isLoading : resultados.isLoading,
        hasError : resultados.hasError
    }


}
