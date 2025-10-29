import React, { useEffect, useRef } from 'react'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)

export default function PriorityChart({ priorityData }) {
    const chartRef = useRef(null)
    const chartInstance = useRef(null)

    const getPriorityColors = (labels) => {
        const priorityColors = {
            'Critical': '#e74c3c',
            'High': '#e67e22', 
            'Moderate': '#f39c12',
            'Low': '#27ae60',
            '1 - Critical': '#e74c3c',
            '2 - High': '#e67e22',
            '3 - Moderate': '#f39c12', 
            '4 - Low': '#27ae60'
        }

        return labels.map(label => priorityColors[label] || '#34495e')
    }

    useEffect(() => {
        if (!chartRef.current || !priorityData || priorityData.labels.length === 0) {
            return
        }

        const ctx = chartRef.current.getContext('2d')

        // Destroy existing chart instance
        if (chartInstance.current) {
            chartInstance.current.destroy()
        }

        const backgroundColors = getPriorityColors(priorityData.labels)

        chartInstance.current = new ChartJS(ctx, {
            type: 'bar',
            data: {
                labels: priorityData.labels,
                datasets: [
                    {
                        label: 'Number of Incidents',
                        data: priorityData.data,
                        backgroundColor: backgroundColors,
                        borderColor: backgroundColors,
                        borderWidth: 1,
                        borderRadius: 6,
                        borderSkipped: false,
                        hoverBackgroundColor: backgroundColors.map(color => color + 'CC'),
                        hoverBorderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(44, 62, 80, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#3498db',
                        borderWidth: 1,
                        cornerRadius: 6,
                        displayColors: false,
                        callbacks: {
                            title: function(context) {
                                return `Priority: ${context[0].label}`
                            },
                            label: function(context) {
                                const count = context.parsed.y
                                const total = context.dataset.data.reduce((a, b) => a + b, 0)
                                const percentage = ((count / total) * 100).toFixed(1)
                                return `${count} incident${count !== 1 ? 's' : ''} (${percentage}%)`
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Priority Level',
                            color: '#7f8c8d',
                            font: {
                                size: 12,
                                weight: '600'
                            }
                        },
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#7f8c8d'
                        }
                    },
                    y: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Number of Incidents',
                            color: '#7f8c8d',
                            font: {
                                size: 12,
                                weight: '600'
                            }
                        },
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)',
                            borderDash: [2, 2]
                        },
                        ticks: {
                            color: '#7f8c8d',
                            stepSize: 1
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        })

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy()
                chartInstance.current = null
            }
        }
    }, [priorityData])

    if (!priorityData || priorityData.labels.length === 0) {
        return (
            <div style={{ 
                height: '300px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#7f8c8d',
                fontSize: '14px'
            }}>
                No priority data available
            </div>
        )
    }

    return (
        <div style={{ height: '300px', position: 'relative' }}>
            <canvas ref={chartRef}></canvas>
        </div>
    )
}