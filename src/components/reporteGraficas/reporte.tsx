"use client"

import Select from "react-select"
import { useEffect, useState } from "react"
import styles from "./Reporte.module.css"
import axios from "axios"

import Antiguedad from "./Graficas/Antiguedad"
import Procesador from "./Graficas/Procesador"
import SistemaOperativo from "./Graficas/SistemaOperativo"
import Uso from "./Graficas/Uso"

type AdscripcionOption = {
    id_adscripcion: string
    adscripcion: string
}

type UsoOption = {
    id_uso: string
    tipo_uso: string
}

type SoOption = {
    id_sistema_operativo: string
    sistema_operativo: string
}

type ProcesadorOption = {
    id_procesador: string
    procesador: string
}

export default function Reporte() {

    const [adscripciones, setAdscripciones] = useState<AdscripcionOption[]>([])
    const [adscripcionesSeleccionadas, setAdscripcionesSeleccionadas] = useState<AdscripcionOption[]>([])

    const [procesadores, setProcesadores] = useState<ProcesadorOption[]>([])
    const [procesadorSeleccionado, setProcesadorSeleccionado] = useState<ProcesadorOption[]>([])

    const [sistemasOperativos, setSistemasOperativos] = useState<SoOption[]>([])
    const [soSeleccionado, setSoSeleccionado] = useState<SoOption[]>([])

    const [usos, setUsos] = useState<UsoOption[]>([])
    const [usoSeleccionado, setUsoSeleccionado] = useState<UsoOption[]>([])


    const [antiguedadActiva, setAntiguedadActiva] = useState(false)

    useEffect(() => {

        const cargarDatos = async () => {

            const [
                adscripcionRes,
                procesadorRes,
                usoRes,
                soRes
            ] = await Promise.all([
                axios.get("http://localhost:3001/equipos/adscripciones"),
                axios.get("http://localhost:3001/equipos/procesador-tipo-equipos"),
                axios.get("http://localhost:3001/equipos/usos"),
                axios.get("http://localhost:3001/equipos/sistemas-operativos")
            ])

            setAdscripciones(adscripcionRes.data)
            setProcesadores(procesadorRes.data)
            setUsos(usoRes.data)
            setSistemasOperativos(soRes.data)

        }

        cargarDatos()

    }, [])

    function agregar<T>(option: T | null, lista: T[], setLista: (v: T[]) => void, key: keyof T) {

        if (!option) return

        const existe = lista.some((item) => item[key] === option[key])

        if (!existe) {
            setLista([...lista, option])
        }

    }

    function eliminar<T>(id: string, lista: T[], setLista: (v: T[]) => void, key: keyof T) {

        setLista(
            lista.filter((item) => item[key] !== id)
        )

    }

    const generarReporte = () => {

        console.log("Adscripciones:", adscripcionesSeleccionadas)
        console.log("Procesadores:", procesadorSeleccionado)
        console.log("Sistemas Operativos:", soSeleccionado)
        console.log("Usos:", usoSeleccionado)
        console.log("Antigüedad activa:", antiguedadActiva)

    }

    return (
        <>
            <div className={styles.container}>

                <section className={styles.filtro}>

                    {/* ADSCRIPCION */}

                    <div className={styles.containerSelection}>
                        <label className={styles.adscripcion}>Adscripción</label>

                        <Select
                            options={adscripciones}
                            getOptionLabel={(o) => o.adscripcion}
                            getOptionValue={(o) => o.id_adscripcion}
                            onChange={(o) => agregar(o, adscripcionesSeleccionadas, setAdscripcionesSeleccionadas, "id_adscripcion")}
                        />

                        <div className={styles.lista}>

                            {adscripcionesSeleccionadas.map((a) => (

                                <div key={a.id_adscripcion} className={styles.chip}>

                                    <span>{a.adscripcion}</span>

                                    <button
                                        className={styles.remove}
                                        onClick={() => eliminar(a.id_adscripcion, adscripcionesSeleccionadas, setAdscripcionesSeleccionadas, "id_adscripcion")}
                                    >
                                        ✕
                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>


                    {/* PROCESADOR */}

                    <div className={styles.containerSelection}>

                        <label className={styles.adscripcion}>Procesador</label>

                        <Select
                            options={procesadores}
                            getOptionLabel={(o) => o.procesador}
                            getOptionValue={(o) => o.id_procesador}
                            onChange={(o) =>
                                agregar(o, procesadorSeleccionado, setProcesadorSeleccionado, "id_procesador")
                            }
                        />

                        <div className={styles.lista}>

                            {procesadorSeleccionado.map((p) => (

                                <div key={p.id_procesador} className={styles.chip}>

                                    <span>{p.procesador}</span>

                                    <button
                                        className={styles.remove}
                                        onClick={() =>
                                            eliminar(p.id_procesador, procesadorSeleccionado, setProcesadorSeleccionado, "id_procesador")
                                        }
                                    >
                                        ✕
                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>



                    {/* SISTEMA OPERATIVO */}

                    <div className={styles.containerSelection}>

                        <label className={styles.adscripcion}>Sistema Operativo</label>

                        <Select
                            options={sistemasOperativos}
                            getOptionLabel={(o) => o.sistema_operativo}
                            getOptionValue={(o) => o.id_sistema_operativo}
                            onChange={(o) =>
                                agregar(o, soSeleccionado, setSoSeleccionado, "id_sistema_operativo")
                            }
                        />

                        <div className={styles.lista}>

                            {soSeleccionado.map((s) => (

                                <div key={s.id_sistema_operativo} className={styles.chip}>

                                    <span>{s.sistema_operativo}</span>

                                    <button
                                        className={styles.remove}
                                        onClick={() =>
                                            eliminar(s.id_sistema_operativo, soSeleccionado, setSoSeleccionado, "id_sistema_operativo")
                                        }
                                    >
                                        ✕
                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>


                    {/* USO */}

                    <div className={styles.containerSelection}>

                        <label className={styles.adscripcion}>Uso</label>

                        <Select
                            options={usos}
                            getOptionLabel={(o) => o.tipo_uso}
                            getOptionValue={(o) => o.id_uso}
                            onChange={(o) =>
                                agregar(o, usoSeleccionado, setUsoSeleccionado, "id_uso")
                            }
                        />

                        <div className={styles.lista}>

                            {usoSeleccionado.map((u) => (

                                <div key={u.id_uso} className={styles.chip}>

                                    <span>{u.tipo_uso}</span>

                                    <button
                                        className={styles.remove}
                                        onClick={() =>
                                            eliminar(u.id_uso, usoSeleccionado, setUsoSeleccionado, "id_uso")
                                        }
                                    >
                                        ✕
                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>


                    <div className={styles.containerSelection}>

                        <label className={styles.adscripcion}>Antigüedad</label>

                        <button
                            className={styles.toggle}
                            onClick={() => setAntiguedadActiva(!antiguedadActiva)}
                        >
                            {antiguedadActiva ? "Desactivar" : "Activar"}
                        </button>

                    </div>


                </section>

                <button
                    className={styles.button}
                    onClick={generarReporte}
                >
                    Generar reporte
                </button>

            </div>


            <section className={styles.graficas}>

                <Antiguedad />
                <Uso />
                <Procesador />
                <SistemaOperativo />

            </section>

        </>
    )

}
