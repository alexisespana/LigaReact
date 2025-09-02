
const BASE_URL = 'http://ms-futbol.test/';


export const menuCategoria = async () => {
    const url = `categorias`
    const resp = await fetch(BASE_URL + url);
    const { data } = await resp.json();
    return [data];

}
export const TablasPosiciones = async () => {
    const url = `posiciones`
    const resp = await fetch(BASE_URL + url);
    const { data,categoria } = await resp.json();
    // console.log(data);
    return [data,categoria];

}

export const getResultados = async (idResult) => {

    let url = '';

    if (!idResult) {
        url = `resultados`

    }
    else {
        url = `resultados/${idResult}`

    }

    const resp = await fetch(BASE_URL + url);
    const { data, otrosResultados, jornada } = await resp.json();
    // const { otrosResultados } = await resp.json();
    // console.log(data);
    return [data, otrosResultados,jornada];

}
export const getResultadosCategoria = async (idCategoria, idJornada) => {
    // console.log(idCategoria);

    let url = `resultados/Categoria`

    const resp = await fetch(BASE_URL + url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            categoria: idCategoria,
            jornada: idJornada,
            body: "My post content."
        })
    });

    const { data, categoria, jornada } = await resp.json();
    // const { otrosResultados } = await resp.json();
    // console.log(categoria);
    return [data, categoria, jornada];

}

export const getTablaGoleadores = async () => {
    const url = `goleadores`
    const resp = await fetch(BASE_URL + url);
    const { data } = await resp.json();
    // console.log(data);
    return data;

}

export const getNoticiasJornada = async () => {
    const url = `noticias/noticiasJornada`
    const resp = await fetch(BASE_URL + url);
    const { data } = await resp.json();
    // console.log(data);
    return data;

}

