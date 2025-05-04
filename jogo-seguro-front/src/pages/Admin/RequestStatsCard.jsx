import React, {useEffect, useState} from "react";
import axios from "axios";
import {
    PieChart,
    Pie,
    Cell,
    Legend,
    ResponsiveContainer
} from "recharts";

const methodColors = {
    GET: "#8884d8",
    POST: "#82ca9d",
    PUT: "#ffc658",
    DELETE: "#ff7f7f",
    OUTROS: "#d0ed57",
    Requisições: "#999999"
};

const getMethodCounts = (logs) => {
    const counts = {
        GET: 0,
        POST: 0,
        PUT: 0,
        DELETE: 0,
        OUTROS: 0
    };

    logs.forEach(log => {
        const method = log.method?.toUpperCase();
        if (counts.hasOwnProperty(method)) {
            counts[method]++;
        } else {
            counts.OUTROS++;
        }
    });

    const total = logs.length;

    const pieData = Object.entries(counts).map(([method, value]) => ({
        name: method,
        value
    }));

    pieData.push({name: "Requisições", value: total});

    return pieData;
};

const RequestStatsCard = () => {
    const API_ROUTE = "http://localhost:1330"
    const [pieData, setPieData] = useState([]);
    const [userId, setUserId] = useState(null);

    // user
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userId'));
        if (user) {
            setUserId(user);
        }
    }, []);

    useEffect(() => {
        const fetchLogs = async () => {
            try {

                const res = await axios.get(`${API_ROUTE}/api/requests/${userId}`);
                const formatted = getMethodCounts(res.data);
                setPieData(formatted);
            } catch (err) {
                console.error("Erro ao buscar logs:", err);
            }
        };

        fetchLogs();
    }, []);

    const COLORS = pieData.map(entry => methodColors[entry.name] || "#ccc");

    return (
        <div style={{
            width: "100%",
            maxWidth: "700px",
            height: "350px",
            margin: "0 auto",
            background: "#fff",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            padding: "24px"
        }}>

            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index]}/>
                        ))}
                    </Pie>
                    <Legend verticalAlign="middle" align="right" layout="vertical"/>
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RequestStatsCard;
