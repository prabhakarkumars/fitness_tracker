export class AnalyticsService {
    constructor() {
        this.tableName = 'x_hete_fitness_tra_incident'
    }

    // Get all incidents for analytics
    async getAllIncidents() {
        try {
            const response = await fetch(`/api/now/table/${this.tableName}?sysparm_display_value=all&sysparm_fields=sys_id,number,status,priority,opened_at,resolved_at&sysparm_limit=1000`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'X-UserToken': window.g_ck,
                },
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error?.message || `HTTP error ${response.status}`)
            }

            const { result } = await response.json()
            return result || []
        } catch (error) {
            console.error('Error fetching incidents for analytics:', error)
            throw error
        }
    }

    // Calculate incident volume trends over time
    calculateVolumeData(incidents) {
        const volumeByDate = {}
        
        incidents.forEach(incident => {
            const openedAt = incident.opened_at?.display_value || incident.opened_at
            if (openedAt) {
                const date = new Date(openedAt).toISOString().split('T')[0] // YYYY-MM-DD format
                volumeByDate[date] = (volumeByDate[date] || 0) + 1
            }
        })

        // Sort by date and format for Chart.js
        const sortedDates = Object.keys(volumeByDate).sort()
        return {
            labels: sortedDates,
            data: sortedDates.map(date => volumeByDate[date])
        }
    }

    // Calculate status distribution
    calculateStatusDistribution(incidents) {
        const statusCounts = {}
        
        incidents.forEach(incident => {
            const status = incident.status?.display_value || incident.status || 'Unknown'
            statusCounts[status] = (statusCounts[status] || 0) + 1
        })

        return {
            labels: Object.keys(statusCounts),
            data: Object.values(statusCounts)
        }
    }

    // Calculate priority breakdown
    calculatePriorityBreakdown(incidents) {
        const priorityCounts = {}
        
        incidents.forEach(incident => {
            const priority = incident.priority?.display_value || incident.priority || 'Unknown'
            priorityCounts[priority] = (priorityCounts[priority] || 0) + 1
        })

        return {
            labels: Object.keys(priorityCounts),
            data: Object.values(priorityCounts)
        }
    }

    // Calculate resolution time metrics
    calculateResolutionMetrics(incidents) {
        const resolvedIncidents = incidents.filter(incident => {
            const status = incident.status?.value || incident.status
            return status === 'resolved' || status === 'closed'
        })

        const resolutionTimes = resolvedIncidents
            .map(incident => {
                const openedAt = new Date(incident.opened_at?.display_value || incident.opened_at)
                const resolvedAt = new Date(incident.resolved_at?.display_value || incident.resolved_at || new Date())
                
                if (isNaN(openedAt.getTime()) || isNaN(resolvedAt.getTime())) {
                    return null
                }
                
                return (resolvedAt - openedAt) / (1000 * 60 * 60) // Convert to hours
            })
            .filter(time => time !== null && time >= 0)

        if (resolutionTimes.length === 0) {
            return {
                averageHours: 0,
                medianHours: 0,
                totalResolved: 0,
                totalIncidents: incidents.length
            }
        }

        resolutionTimes.sort((a, b) => a - b)
        const sum = resolutionTimes.reduce((acc, time) => acc + time, 0)
        const average = sum / resolutionTimes.length
        const median = resolutionTimes[Math.floor(resolutionTimes.length / 2)]

        return {
            averageHours: Math.round(average * 10) / 10,
            medianHours: Math.round(median * 10) / 10,
            totalResolved: resolvedIncidents.length,
            totalIncidents: incidents.length
        }
    }

    // Get key performance indicators
    calculateKPIs(incidents) {
        const now = new Date()
        const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000))
        
        const recentIncidents = incidents.filter(incident => {
            const openedAt = new Date(incident.opened_at?.display_value || incident.opened_at)
            return openedAt >= thirtyDaysAgo
        })

        const statusCounts = this.calculateStatusDistribution(incidents)
        const resolutionMetrics = this.calculateResolutionMetrics(incidents)
        
        const openIncidents = incidents.filter(incident => {
            const status = incident.status?.value || incident.status
            return status === 'new' || status === 'in_progress' || status === 'on_hold'
        }).length

        const criticalIncidents = incidents.filter(incident => {
            const priority = incident.priority?.value || incident.priority
            return priority === '1'
        }).length

        return {
            totalIncidents: incidents.length,
            recentIncidents: recentIncidents.length,
            openIncidents,
            criticalIncidents,
            averageResolutionTime: resolutionMetrics.averageHours,
            resolutionRate: resolutionMetrics.totalIncidents > 0 
                ? Math.round((resolutionMetrics.totalResolved / resolutionMetrics.totalIncidents) * 100) 
                : 0
        }
    }
}