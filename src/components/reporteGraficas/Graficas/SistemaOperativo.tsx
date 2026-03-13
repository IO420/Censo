'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type AdscripcionOption = {
    id_adscripcion: string
    adscripcion: string
}

type UsoOption = {
    id_sistema_operativo: string
    sistema_operativo: string
}

interface Props {
    filtros: any
}

interface so {
    adscripcion: string
    so: string;
    total: number;
}

export default function SistemaOperativo({ filtros }: Props) {
    const [data, setData] = useState<so[]>([])

    useEffect(() => {
        const getAntiguedad = async () => {
            const response = await axios.post("http://localhost:3001/equipos/grafica/so",filtros)

            setData(response.data)
        }
        getAntiguedad()
    }, [filtros])

    return (
        <div style={{ width: "100%", background: "white", borderRadius: "10px", margin: "5px auto", padding: "1rem" }}>
            <h1 style={{ margin: "0" }}>SistemaOperativo</h1>
            <ResponsiveContainer width="100%" aspect={3.5}>
                <BarChart data={data}
                    width={500}
                    height={300}
                    margin={{
                        top: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="so" fontSize={12} angle={30} textAnchor="start" hide />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}