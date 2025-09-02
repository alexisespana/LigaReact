import { useEffect } from "react";
import { useState } from "react"
import { getNoticiasJornada } from "../Api/BaseApi";

export const NoticiasJornadaHooks = (idJornada) => {
    const [noticiasJornada, setNoticiasJornada] = useState({
        noticiasJornada: null,
        jugadorSemana : null,
        porteroSemana : null,
        jugadorTorneo : null,
        porteroTorneo : null,
        isLoading: false,
        hasError: null
    });

    const NoticiasJornada = async () => {
        setNoticiasJornada({
            ...noticiasJornada, isLoading: true,
        });
       const data = await getNoticiasJornada(); 

       setNoticiasJornada({
        noticiasJornada: data.estadisticas_jornada.portada,
        jugadorSemana: data.estadisticas_jornada.jugador_semana,
        porteroSemana: data.estadisticas_jornada.portero_semana,
        jugadorTorneo: data.estadisticas_jornada.jugador_torneo,
        porteroTorneo: data.estadisticas_jornada.portero_torneo,
        isLoading: false,
        hasError: null
       });
    }
    useEffect(() => {
      NoticiasJornada();
    
    },[])
    
    // console.log(noticiasJornada);
    return {
        noticiasJornada: noticiasJornada.noticiasJornada,
        jugadorSemana : noticiasJornada.jugadorSemana,
        porteroSemana : noticiasJornada.porteroSemana,
        jugadorTorneo : noticiasJornada.jugadorTorneo,
        porteroTorneo : noticiasJornada.porteroTorneo,
        isLoading: noticiasJornada.isLoading,
        hasError : noticiasJornada.hasError,
    }
    
 
}
