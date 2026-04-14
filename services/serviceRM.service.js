import { ejercicios } from "../data.js"

export const calculateRM = (persona) => {
    const {masaCorporal, repeticiones} = persona
    const resultados = ejercicios.map((ej)=>{
        const {porcentajeMasa, nombre, id} = ej
        const cantidadRep = repeticiones.find((r)=>r.id===id).cantidad
        const carga = masaCorporal*porcentajeMasa
        const Epley =calculateEpley(carga, cantidadRep)
        const Brzicki =calculateBrzicki(carga, cantidadRep)
        const Lombardi =calculateLombardi(carga, cantidadRep)
        const Lander =calculateLander(carga, cantidadRep)
        const Oconnor =calculateOconnor(carga, cantidadRep)
        const Mayhew =calculateMayhew(carga, cantidadRep)
        const Wathen =calculateWathen(carga, cantidadRep)
        const Baechle =calculateBeachle(carga, cantidadRep)
        return{
            nombre,
            Epley,
            Brzicki,
            Lombardi,
            Lander,
            Oconnor,
            Mayhew,
            Wathen,
            Baechle
        }
    })
    return resultados
}
export const calculateEpley = (carga, rep) => {
    const Epley = 0.0333*carga*rep+carga
    return Epley.toFixed(2)
}
export const calculateBrzicki = (carga, rep) => {
    const Brzicki = carga/(1.0278-0.0278*rep)
    return Brzicki.toFixed(2)
}
export const calculateLombardi = (carga, rep) => {
    const Lombardi = (rep**0.1)*carga
    return Lombardi.toFixed(2) 
}
export const calculateLander = (carga, rep) => {
    const Lander = carga/(1.013-0.0267123*rep)
    return Lander.toFixed(2)
}
export const calculateOconnor = (carga, rep) => {
    const Oconnor = (0.025*rep*carga)+carga
    return Oconnor.toFixed(2)
}
export const calculateMayhew = (carga, rep) => {
    const Mayhew = 100*carga/(52.2+41.9*Math.exp(-0.055*rep))
    return Mayhew.toFixed(2)
}
export const calculateWathen = (carga, rep) => {
    const Wathen = 100*carga/(48.8+53.8*Math.exp(-0.075*rep))
    return Wathen.toFixed(2)
}
export const calculateBeachle = (carga, rep) => {
    const Baechle = (carga*(1+(0.033*rep)))
    return Baechle.toFixed(2)
}
