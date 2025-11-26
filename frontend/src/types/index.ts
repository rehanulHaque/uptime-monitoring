export interface UserTypes {
    id: string,
    name: string,
    email: string,
    password: string,
    createdAt?: Date
}

export interface WebsiteType {
    id: string,
    name: string,
    url: string,
    createdAt?: string,
    lastChecked?: string,
    status?: "UP" | "DOWN",
    responseTime?: number,
    userId: string
}

export interface WebsiteStatus {
    // averageResponseTime is returned from backend as a string (toFixed)
    averageResponseTime: number | string,
    currentStatus: "UP" | "DOWN" | "UNKNOWN",
    // optional website metadata (when merged)
    name?: string,
    url?: string,
    createdAt?: string,
    lastResponseTime?: number,
    uptimePercent?: number,
    details: Array<{
        id: string,
        websiteId: string,
        status: "UP" | "DOWN" | "UNKNOWN",
        checkedAt: string,
        responseTime: number | null,
        // optional free-form message if present
        message?: string
    }>
}