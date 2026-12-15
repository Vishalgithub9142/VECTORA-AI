import { useCallback, useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { InterviewContext } from '../interview.context'
import {
    generateInterviewReport,
    generateResumePdf,
    getAllInterviewReports,
    getInterviewReportById,
} from '../services/interview.api'
import { useToast } from '../../../shared/ui/Toast'

const FALLBACK = {
    generate: 'We could not generate your report. Please try again.',
    fetch: 'We could not load this interview report.',
    list: 'We could not load your interview plans.',
    pdf: 'We could not generate the resume PDF. Please try again.',
}

function messageOf(error, fallback) {
    return error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback
}

export const useInterview = () => {
    const context = useContext(InterviewContext)
    const toast = useToast()
    const { interviewId } = useParams()
    const navigate = useNavigate()

    if (!context) {
        throw new Error('useInterview must be used within an InterviewProvider')
    }

    const {
        loading, setLoading,
        generating, setGenerating,
        downloading, setDownloading,
        error, setError,
        report, setReport,
        reports, setReports,
    } = context

    const handleAuthError = useCallback(
        (err) => {
            if (err?.response?.status !== 401) return false
            toast.info('Your session has expired. Please sign in again.')
            navigate('/login', { replace: true })
            return true
        },
        [navigate, toast]
    )

    const generateReport = useCallback(
        async ({ jobDescription, selfDescription, resumeFile }) => {
            setGenerating(true)
            setError(null)
            try {
                const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
                const created = response.interviewReport
                setReport(created)
                setReports((current) => [created, ...current.filter((item) => item._id !== created._id)])
                toast.success('Your interview strategy is ready.')
                return created
            } catch (err) {
                if (handleAuthError(err)) return null
                const message = messageOf(err, FALLBACK.generate)
                setError(message)
                toast.error(message)
                return null
            } finally {
                setGenerating(false)
            }
        },
        [handleAuthError, setGenerating, setError, setReport, setReports, toast]
    )

    const getReportById = useCallback(
        async (id) => {
            setLoading(true)
            setError(null)
            setReport(null)
            try {
                const response = await getInterviewReportById(id)
                setReport(response.interviewReport)
                return response.interviewReport
            } catch (err) {
                if (handleAuthError(err)) return null
                const message = messageOf(err, FALLBACK.fetch)
                setError(message)
                return null
            } finally {
                setLoading(false)
            }
        },
        [handleAuthError, setError, setLoading, setReport]
    )

    const getReports = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports ?? [])
            return response.interviewReports
        } catch (err) {
            if (handleAuthError(err)) return null
            setError(messageOf(err, FALLBACK.list))
            return null
        } finally {
            setLoading(false)
        }
    }, [handleAuthError, setError, setLoading, setReports])

    const getResumePdf = useCallback(
        async (interviewReportId) => {
            setDownloading(true)
            try {
                const pdf = await generateResumePdf({ interviewReportId })
                const url = window.URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }))
                const link = document.createElement('a')
                link.href = url
                link.download = `resume_${interviewReportId}.pdf`
                document.body.appendChild(link)
                link.click()
                link.remove()
                window.setTimeout(() => window.URL.revokeObjectURL(url), 2000)
                toast.success('Resume downloaded.')
                return true
            } catch (err) {
                if (handleAuthError(err)) return false
                toast.error(messageOf(err, FALLBACK.pdf))
                return false
            } finally {
                setDownloading(false)
            }
        },
        [handleAuthError, setDownloading, toast]
    )

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [interviewId, getReportById, getReports])

    return {
        loading,
        generating,
        downloading,
        error,
        report,
        reports,
        generateReport,
        getReportById,
        getReports,
        getResumePdf,
    }
}
