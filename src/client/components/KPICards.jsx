import React from 'react'
import './KPICards.css'

export default function KPICards({ kpis }) {
    const formatTime = (hours) => {
        if (hours < 24) {
            return `${hours} hrs`
        }
        const days = Math.floor(hours / 24)
        const remainingHours = Math.round(hours % 24)
        return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days} days`
    }

    const kpiItems = [
        {
            title: 'Total Incidents',
            value: kpis.totalIncidents,
            icon: '📊',
            color: 'blue',
            description: 'All time'
        },
        {
            title: 'Recent Incidents',
            value: kpis.recentIncidents,
            icon: '📈',
            color: 'purple',
            description: 'Last 30 days'
        },
        {
            title: 'Open Incidents',
            value: kpis.openIncidents,
            icon: '🔓',
            color: 'orange',
            description: 'Currently active'
        },
        {
            title: 'Critical Priority',
            value: kpis.criticalIncidents,
            icon: '🚨',
            color: 'red',
            description: 'High priority items'
        },
        {
            title: 'Avg Resolution Time',
            value: formatTime(kpis.averageResolutionTime),
            icon: '⏱️',
            color: 'green',
            description: 'Average time to resolve'
        },
        {
            title: 'Resolution Rate',
            value: `${kpis.resolutionRate}%`,
            icon: '✅',
            color: 'teal',
            description: 'Incidents resolved'
        }
    ]

    return (
        <div className="kpi-cards">
            {kpiItems.map((item, index) => (
                <div key={index} className={`kpi-card ${item.color}`}>
                    <div className="kpi-icon">{item.icon}</div>
                    <div className="kpi-content">
                        <h4 className="kpi-title">{item.title}</h4>
                        <div className="kpi-value">{item.value}</div>
                        <p className="kpi-description">{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}