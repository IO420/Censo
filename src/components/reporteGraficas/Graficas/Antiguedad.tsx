'use client'

import axios from "axios";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface antiguedad {
    antiguedad: string;
    total: number;
}

export default function Antiguedad() {
const [antiguedad, setAntiguedad] = useState<antiguedad[]>([
  { antiguedad: "0", total: 0 }
])
    useEffect(() => {
        const getAntiguedad = async () => {
            const response = await axios.get("http://localhost:3001/equipos/grafica/antiguedad")

            setAntiguedad(response.data)
        }
        getAntiguedad()
    }, [])

    return (
        <div style={{ minWidth: "570px", background:"white", borderRadius:"10px", margin:"5px auto", padding:"1rem", maxWidth:"100%"}}>
            <h1 style={{margin:"0"}}>Antigüedad</h1>
            <ResponsiveContainer width="100%" aspect={2}>
                <BarChart data={antiguedad}
                    width={100}
                    height={100}
                    margin={{
                        top: 20,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="antiguedad" fontSize={12}/>
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="total" fill="#095bd6" />

                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}