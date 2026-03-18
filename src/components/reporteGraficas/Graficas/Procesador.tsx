'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Props {
    filtros: any
}

interface procesador {
    adscripcion: string
    procesador: string;
    total: number;
}

const colores = [
    "#818CF8",
    "#34D399",
    "#FBBF24",
    "#F87171",
    "#67E8F9",
    "#C084FC"
]

const api_url = process.env.NEXT_PUBLIC_API_URL;

export default function Procesador({ filtros }: Props) {
    const [data, setData] = useState<procesador[]>([])

    useEffect(() => {
        const getAntiguedad = async () => {
            const response = await axios.post(`${api_url}/equipos/grafica/procesador`, filtros)

            setData(response.data)
        }
        getAntiguedad()
    }, [filtros])

    const tieneAdscripciones = data.some(d => d.adscripcion)

    let dataTransformada = data
    let adscripciones: string[] = []

    if (tieneAdscripciones) {

        adscripciones = [...new Set(data.map(d => d.adscripcion))]

        dataTransformada = Object.values(
            data.reduce((acc: any, item: any) => {

                if (!acc[item.procesador]) {
                    acc[item.procesador] = { procesador: item.procesador }
                }

                acc[item.procesador][item.adscripcion] = Number(item.total)

                return acc

            }, {})
        )
    }

    return (
        <div style={{ width: "100%", background: "white", borderRadius: "10px", margin: "5px auto", padding: "1rem" }}>
            <h1 style={{ margin: "0" }}>Procesador</h1>
            <ResponsiveContainer width="100%" aspect={3.5}>
                <BarChart data={dataTransformada}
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
                    <Tooltip
                        formatter={(value) => [`${value}`]}
                    />     
                    <Legend />
                    {tieneAdscripciones ? (

                        adscripciones.map((ads, i) => (
                            <Bar
                                key={ads}
                                dataKey={ads}
                                fill={colores[i % colores.length]}
                            />
                        ))

                    ) : (

                        <Bar
                            dataKey="total"
                            fill="#095bd6"
                        />

                    )}
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}