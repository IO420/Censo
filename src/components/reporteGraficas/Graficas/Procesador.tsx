'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type AdscripcionOption = {
    id_adscripcion: string
    adscripcion: string
}

type ProcesadorOption = {
    id_procesador: string
    procesador: string
}

interface Props {
    filtros: any
}

interface procesador {
    adscripcion: string
    procesador: string;
    total: number;
}

export default function Procesador({ filtros }: Props) {
    const [data, setData] = useState<procesador[]>([])

    useEffect(() => {
        const getAntiguedad = async () => {
            const response = await axios.post("http://localhost:3001/equipos/grafica/procesador",filtros)

            setData(response.data)
        }
        getAntiguedad()
    }, [filtros])

    return (
        <div style={{ width: "100%", background: "white", borderRadius: "10px", margin: "5px auto", padding: "1rem" }}>
            <h1 style={{ margin: "0" }}>Procesador</h1>
            <ResponsiveContainer width="100%" aspect={3.5} minHeight={270}>
                <BarChart data={data}
                    width={500}
                    height={300}
                    margin={{
                        top: 20,
                        bottom: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="procesador" fontSize={12} angle={40} textAnchor="start" hide />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}