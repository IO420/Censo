'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface antiguedad {
    so: string;
    total: number;
}

export default function SistemaOperativo() {
    const [antiguedad, setAntiguedad] = useState<antiguedad[]>([])

    useEffect(() => {
        const getAntiguedad = async () => {
            const response = await axios.get("http://localhost:3001/equipos/grafica/so")

            setAntiguedad(response.data)
        }
        getAntiguedad()
    }, [])

    return (
        <div style={{ width:"100%", background:"white", borderRadius:"10px", margin:"5px auto", padding:"1rem"}}>
            <h1 style={{margin:"0"}}>SistemaOperativo</h1>
            <ResponsiveContainer width="100%" aspect={3}>
                <BarChart data={antiguedad}
                    width={500}
                    height={300}
                    margin={{
                        top: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="so" fontSize={12} angle={30} textAnchor="start" hide/>
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}