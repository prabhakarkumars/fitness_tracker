import React, { useEffect, useRef } from 'react'
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function StatusChart({ statusData }) {
    const chartRef = useRef(null)
    const chartInstance = useRef(null)

    const getStatusColors = (labels) => {
        const statusColors = {
            'New': '#e74c3c',
            'In Progress': '#f39c12',
            'On Hold': '#9b59b6',
            'Resolved': '#27ae60',
            'Closed': '#95a5a6'
        }

        return labels.map(label => statusColors[label] || '#34495e')
    }

    useEffect(() => {
        if (!chartRef.current || !statusData || statusData.labels.length === 0) {
            return
        }

        const ctx = chartRef.current.getContext('2d')

        // Destroy existing chart instance
        if (chartInstance.current) {
            chartInstance.current.destroy()
        }

        const backgroundColors = getStatusColors(statusData.labels)

        chartInstance.current = new ChartJS(ctx, {
            type: 'doughnut',
            data: {
                labels: statusData.labels,
                datasets: [
                    {
                        data: statusData.data,
                        backgroundColor: backgroundColors,
                        borderColor: '#ffffff',
                        borderWidth: 3,
                        hoverBorderWidth: 4,
                        hoverOffset: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            color: '#2c3e50',
                            font: {
                                size: 12,
                                weight: '500'
                            },
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(44, 62, 80, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#3498db',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                const label = context.label
                                const value = context.parsed
                                const total = context.dataset.data.reduce((a, b) => a + b, 0)
                                const percentage = ((value / total) * 100).toFixed(1)
                                return `${label}: ${value} (${percentage}%)`
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    animateScale: true
                }
            }
        })

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy()
                chartInstance.current = null
            }
        }
    }, [statusData])

    if (!statusData || statusData.labels.length === 0) {
        return (
            <div style={{ 
                height: '300px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#7f8c8d',
                fontSize: '14px'
            }}>
                No status data available
            </div>
        )
    }

    return (
        <div style={{ height: '300px', position: 'relative' }}>
            <canvas ref={chartRef}></canvas>
        </div>
    )
}