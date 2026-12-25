import React from 'react'
import { FaLayerGroup } from 'react-icons/fa'

export default function StatCard({ title, count, icon, color}) {
    return(
        <div className={`stat-card ${color}`}>
            <div className={`stat-icon ${icon}`}>
                <FaLayerGroup  />
            </div>
            <h3>{count}</h3>
            <p>{title}</p>
        </div>
    )
}

