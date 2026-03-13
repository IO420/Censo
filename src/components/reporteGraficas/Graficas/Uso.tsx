'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type AdscripcionOption = {
    id_adscripcion: string
    adscripcion: string
}

type UsoOption = {
    id_uso: string
    tipo_uso: string
}

interface Props {
    filtros: any
}

interface UsoData {
    uso: string
    adscripcion: string
    total: number
}

export default function Uso({ filtros }: Props) {
    const [data, setData] = useState<UsoData[]>([])

    useEffect(() => {
        const getUso = async () => {
            const response = await axios.post(
                "http://localhost:3001/equipos/grafica/uso",filtros
            )
            setData(response.data)
        }
        getUso()

    }, [filtros])

    return (
        <div style={{ minWidth: "570px", background: "white", borderRadius: "10px", margin: "5px auto", padding: "1rem" }}>
            <h1 style={{ margin: "0" }}>Uso</h1>
            <ResponsiveContainer width="100%" aspect={2.5} minHeight={220}>
                <BarChart data={data}
                    width={500}
                    height={300}
                    margin={{
                        top: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="uso" fontSize={12} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}