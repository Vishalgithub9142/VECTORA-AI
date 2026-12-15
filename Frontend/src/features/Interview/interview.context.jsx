import { createContext, useState } from 'react'

export const InterviewContext = createContext()

export const InterviewProvider = ({ children }) => {
    const [loading, setLoading] = useState(true)          // fetching a report / the report list
    const [generating, setGenerating] = useState(false)    // AI report generation in progress
    const [downloading, setDownloading] = useState(false)  // resume PDF generation in progress
    const [error, setError] = useState(null)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])

    return (
        <InterviewContext.Provider
            value={{
                loading, setLoading,
                generating, setGenerating,
                downloading, setDownloading,
                error, setError,
                report, setReport,
                reports, setReports,
            }}
        >
            {children}
        </InterviewContext.Provider>
    )
}
