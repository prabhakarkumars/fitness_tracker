import React, { useState, useEffect, useMemo } from 'react'
import { IncidentService } from './services/IncidentService'
import IncidentList from './components/IncidentList'
import IncidentForm from './components/IncidentForm'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import './app.css'

export default function App() {
    const [incidents, setIncidents] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [selectedIncident, setSelectedIncident] = useState(null)
    const [error, setError] = useState(null)
    const [activeTab, setActiveTab] = useState('incidents')

    const incidentService = useMemo(() => new IncidentService(), [])

    const refreshIncidents = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await incidentService.list()
            setIncidents(data)
        } catch (err) {
            setError('Failed to load incidents: ' + (err.message || 'Unknown error'))
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        void refreshIncidents()
    }, [])

    const handleCreateClick = () => {
        setSelectedIncident(null)
        setShowForm(true)
    }

    const handleEditClick = (incident) => {
        setSelectedIncident(incident)
        setShowForm(true)
    }

    const handleFormClose = () => {
        setShowForm(false)
        setSelectedIncident(null)
    }

    const handleFormSubmit = async (formData) => {
        setLoading(true)
        try {
            if (selectedIncident) {
                const sysId =
                    typeof selectedIncident.sys_id === 'object'
                        ? selectedIncident.sys_id.value
                        : selectedIncident.sys_id
                await incidentService.update(sysId, formData)
            } else {
                await incidentService.create(formData)
            }
            setShowForm(false)
            await refreshIncidents()
        } catch (err) {
            setError('Failed to save incident: ' + (err.message || 'Unknown error'))
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const renderContent = () => {
        if (activeTab === 'analytics') {
            return <AnalyticsDashboard />
        }

        return (
            <>
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError(null)}>Dismiss</button>
                    </div>
                )}

                {loading ? (
                    <div className="loading">Loading...</div>
                ) : (
                    <IncidentList
                        incidents={incidents}
                        onEdit={handleEditClick}
                        onRefresh={refreshIncidents}
                        service={incidentService}
                    />
                )}
            </>
        )
    }

    return (
        <div className="incident-app">
            <header className="app-header">
                <div className="header-content">
                    <h1>Incident Response Manager</h1>
                    <nav className="app-nav">
                        <button 
                            className={`nav-button incidents-button ${activeTab === 'incidents' ? 'active' : ''}`}
                            onClick={() => setActiveTab('incidents')}
                        >
                            📋 Incidents
                        </button>
                        <button 
                            className={`nav-button analytics-button ${activeTab === 'analytics' ? 'active' : ''}`}
                            onClick={() => setActiveTab('analytics')}
                        >
                            📊 Analytics
                        </button>
                    </nav>
                </div>
                {activeTab === 'incidents' && (
                    <button className="create-button" onClick={handleCreateClick}>
                        Create New Incident
                    </button>
                )}
            </header>

            {renderContent()}

            {showForm && (
                <IncidentForm incident={selectedIncident} onSubmit={handleFormSubmit} onCancel={handleFormClose} />
            )}
        </div>
    )
}