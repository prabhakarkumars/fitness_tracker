import React from 'react'

export default function ResolutionMetrics({ metrics }) {
    const formatTime = (hours) => {
        if (hours === 0) return 'N/A'
        if (hours < 1) return `${Math.round(hours * 60)} min`
        if (hours < 24) return `${Math.round(hours * 10) / 10} hrs`
        const days = Math.floor(hours / 24)
        const remainingHours = Math.round(hours % 24)
        return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days} days`
    }

    const getResolutionRateColor = (rate) => {
        if (rate >= 80) return '#27ae60' // Green
        if (rate >= 60) return '#f39c12' // Orange
        return '#e74c3c' // Red
    }

    const metricsData = [
        {
            label: 'Average Resolution Time',
            value: formatTime(metrics.averageResolutionTime),
            icon: '⏱️',
            color: '#3498db'
        },
        {
            label: 'Median Resolution Time', 
            value: formatTime(metrics.medianHours),
            icon: '📊',
            color: '#9b59b6'
        },
        {
            label: 'Total Resolved',
            value: `${metrics.totalResolved} of ${metrics.totalIncidents}`,
            icon: '✅',
            color: '#27ae60'
        },
        {
            label: 'Resolution Rate',
            value: `${Math.round((metrics.totalResolved / metrics.totalIncidents) * 100)}%`,
            icon: '📈',
            color: getResolutionRateColor((metrics.totalResolved / metrics.totalIncidents) * 100)
        }
    ]

    return (
        <div style={{ height: '300px', padding: '20px 0' }}>
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '15px',
                height: '100%'
            }}>
                {metricsData.map((metric, index) => (
                    <div key={index} style={{
                        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                        padding: '20px',
                        borderRadius: '10px',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        border: `2px solid ${metric.color}20`,
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)'
                        e.target.style.boxShadow = `0 4px 12px ${metric.color}30`
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)'
                        e.target.style.boxShadow = 'none'
                    }}>
                        <div style={{
                            fontSize: '2rem',
                            marginBottom: '10px',
                            padding: '10px',
                            background: `${metric.color}15`,
                            borderRadius: '50%',
                            width: '60px',
                            height: '60px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {metric.icon}
                        </div>
                        <div style={{
                            fontSize: '24px',
                            fontWeight: '700',
                            color: metric.color,
                            marginBottom: '8px',
                            lineHeight: '1.2'
                        }}>
                            {metric.value}
                        </div>
                        <div style={{
                            fontSize: '12px',
                            color: '#7f8c8d',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            fontWeight: '600',
                            lineHeight: '1.3'
                        }}>
                            {metric.label}
                        </div>
                    </div>
                ))}
            </div>

            {metrics.totalIncidents === 0 && (
                <div style={{
                    textAlign: 'center',
                    color: '#7f8c8d',
                    fontSize: '14px',
                    marginTop: '20px',
                    padding: '20px',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    border: '1px dashed #dee2e6'
                }}>
                    No resolution data available - no incidents found
                </div>
            )}

            {metrics.totalResolved === 0 && metrics.totalIncidents > 0 && (
                <div style={{
                    textAlign: 'center',
                    color: '#7f8c8d',
                    fontSize: '14px',
                    marginTop: '20px',
                    padding: '20px',
                    background: '#fff3cd',
                    borderRadius: '8px',
                    border: '1px solid #ffeaa7'
                }}>
                    No incidents have been resolved yet
                </div>
            )}
        </div>
    )
}