'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

type AdscripcionOption = {
    id_adscripcion: string
    adscripcion: string
}

interface Props {
    filtros: any
}

interface AntiguedadData {
    adscripcion: string
    antiguedad: string
    total: number
}

export default function Antiguedad({ filtros }: Props) {

    const [data, setData] = useState<AntiguedadData[]>([])

    useEffect(() => {

        const getAntiguedad = async () => {

            const response = await axios.post(
                "http://localhost:3001/equipos/grafica/antiguedad",
                filtros
            )

            setData(response.data)

        }

        getAntiguedad()

    }, [filtros])

    return (
        <div
            style={{
                minWidth: "570px",
                background: "white",
                borderRadius: "10px",
                margin: "5px auto",
                padding: "1rem",
                maxWidth: "100%"
            }}
        >

            <h1 style={{ margin: "0" }}>Antigüedad</h1>

            <ResponsiveContainer width="100%" aspect={2.5}>

                <BarChart
                    data={data}
                    margin={{ top: 20 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="antiguedad" fontSize={12} />

                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}