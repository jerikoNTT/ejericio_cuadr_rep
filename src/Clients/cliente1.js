import axios from "axios";

const consumirApi = (endpoint) => {
    const respuesta = axios.get(endpoint).then(respuesta => respuesta.data);
    return respuesta;
}

export const consumirApifachada = async (id) => {
    return await consumirApi(`https://pokeapi.co/api/v2/pokemon/${id}`);
}