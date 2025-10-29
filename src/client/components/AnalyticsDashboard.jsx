import React, { useState, useEffect, useMemo } from 'react'
import { AnalyticsService } from '../services/AnalyticsService'
import KPICards from './KPICards'
import VolumeChart from './VolumeChart'
import StatusChart from './StatusChart'
import PriorityChart from './PriorityChart'
import ResolutionMetrics from './ResolutionMetrics'
import './AnalyticsDashboard.css'

export default function AnalyticsDashboard() {
    const [incidents, setIncidents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [refreshing, setRefreshing] = useState(false)

    const analyticsService = useMemo(() => new AnalyticsService(), [])

    const loadAnalyticsData = async () => {
        try {
            setError(null)
            const data = await analyticsService.getAllIncidents()
            setIncidents(data)
        } catch (err) {
            setError('Failed to load analytics data: ' + (err.message || 'Unknown error'))
            console.error(err)
        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }

    useEffect(() => {
        void loadAnalyticsData()
    }, [])

    const handleRefresh = async () => {
        setRefreshing(true)
        await loadAnalyticsData()
    }

    // Calculate analytics data
    const analyticsData = useMemo(() => {
        if (incidents.length === 0) return null

        return {
            kpis: analyticsService.calculateKPIs(incidents),
            volumeData: analyticsService.calculateVolumeData(incidents),
            statusData: analyticsService.calculateStatusDistribution(incidents),
            priorityData: analyticsService.calculatePriorityBreakdown(incidents),
            resolutionMetrics: analyticsService.calculateResolutionMetrics(incidents)
        }
    }, [incidents, analyticsService])

    if (loading) {
        return (
            <div className="analytics-loading">
                <div className="loading-spinner"></div>
                <p>Loading analytics data...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="analytics-error">
                <h3>Error Loading Analytics</h3>
                <p>{error}</p>
                <button onClick={handleRefresh} className="retry-button">
                    Try Again
                </button>
            </div>
        )
    }

    if (!analyticsData || incidents.length === 0) {
        return (
            <div className="analytics-empty">
                <h3>No Data Available</h3>
                <p>No incidents found for analysis.</p>
                <button onClick={handleRefresh} className="refresh-button">
                    Refresh Data
                </button>
            </div>
        )
    }

    return (
        <div className="analytics-dashboard">
            <div className="analytics-header">
                <h2>Incident Analytics Dashboard</h2>
                <button 
                    onClick={handleRefresh} 
                    className={`refresh-button ${refreshing ? 'refreshing' : ''}`}
                    disabled={refreshing}
                >
                    {refreshing ? 'Refreshing...' : 'Refresh Data'}
                </button>
            </div>

            <KPICards kpis={analyticsData.kpis} />

            <div className="charts-grid">
                <div className="chart-container">
                    <h3>Incident Volume Trends</h3>
                    <VolumeChart volumeData={analyticsData.volumeData} />
                </div>

                <div className="chart-container">
                    <h3>Status Distribution</h3>
                    <StatusChart statusData={analyticsData.statusData} />
                </div>

                <div className="chart-container">
                    <h3>Priority Breakdown</h3>
                    <PriorityChart priorityData={analyticsData.priorityData} />
                </div>

                <div className="chart-container">
                    <h3>Resolution Performance</h3>
                    <ResolutionMetrics metrics={analyticsData.resolutionMetrics} />
                </div>
            </div>

            <div className="analytics-footer">
                <p>Last updated: {new Date().toLocaleString()}</p>
                <p>Total incidents analyzed: {incidents.length}</p>
            </div>
        </div>
    )
}