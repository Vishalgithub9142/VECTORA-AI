const { PDFParse } = require('pdf-parse');
const mongoose = require('mongoose');
const { generateInterviewReport, generateResumePdf } = require('../services/ai.service')
const interviewReportModel = require('../models/interviewReport.model')
const logger = require('../logger')

// Fields that are heavy and must never be sent in the "list" response.
const REPORT_LIST_PROJECTION = [
    '-resume',
    '-selfDescription',
    '-jobDescription',
    '-technicalQuestion',
    '-behaviouralQuestion',
    '-skillGap',
    '-preparationPlan',
    '-__v',
].join(' ')

async function generateInterviewReportController(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Resume file is required' })
        }

        if (req.file.buffer.subarray(0, 5).toString() !== '%PDF-') {
            return res.status(400).json({ message: 'Uploaded file is not a valid PDF' })
        }

        const { jobDescription, selfDescription } = req.body
        if (typeof jobDescription !== 'string' || typeof selfDescription !== 'string' ||
            jobDescription.length > 20000 || selfDescription.length > 10000) {
            return res.status(400).json({ message: 'Descriptions are missing or exceed the allowed length' })
        }

        let resumeText
        const parser = new PDFParse({ data: req.file.buffer })
        try {
            const data = await parser.getText()
            resumeText = data.text?.trim() || ''
        } catch (parseError) {
            logger.warn(`PDF could not be parsed: ${parseError.message}`)
            return res.status(400).json({ message: 'Could not read the uploaded PDF. Please try another file.' })
        } finally {
            await parser.destroy?.()
        }

        if (!resumeText) {
            return res.status(400).json({ message: 'The uploaded PDF does not contain any readable text' })
        }
        if (resumeText.length > 50000) {
            return res.status(400).json({ message: 'Resume text exceeds the allowed length' })
        }

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeText,
            jobDescription,
            selfDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            jobDescription,
            selfDescription,
            ...interviewReportByAi
        })

        logger.info(`Interview report ${interviewReport._id} generated for user ${req.user.id}`)

        return res.status(201).json({
            message: 'Interview report generated successfully',
            interviewReport
        })
    } catch (error) {
        logger.error(`generateInterviewReportController failed: ${error.message}`)
        return res.status(500).json({ message: 'Failed to generate interview report' })
    }
}

async function getInterviewReportByIdController(req, res) {
    try {
        const { interviewId } = req.params
        if (!mongoose.Types.ObjectId.isValid(interviewId)) {
            return res.status(400).json({ message: 'Invalid report ID' })
        }

        const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

        if (!interviewReport) {
            return res.status(404).json({ message: 'Interview report not found' })
        }

        return res.status(200).json({
            message: 'Interview report fetched successfully',
            interviewReport
        })
    } catch (error) {
        logger.error(`getInterviewReportByIdController failed: ${error.message}`)
        return res.status(500).json({ message: 'Failed to fetch interview report' })
    }
}

/**
 * @route GET /api/interview/
 * @description get all interview reports of the logged-in user (summary only)
 * @access private
 */
async function getAllInterviewReportsController(req, res) {
    try {
        const interviewReports = await interviewReportModel
            .find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .select(REPORT_LIST_PROJECTION)

        return res.status(200).json({
            message: 'Interview reports fetched successfully.',
            interviewReports
        })
    } catch (error) {
        logger.error(`getAllInterviewReportsController failed: ${error.message}`)
        return res.status(500).json({ message: 'Failed to fetch interview reports' })
    }
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    try {
        const { interviewReportId } = req.params
        if (!mongoose.Types.ObjectId.isValid(interviewReportId)) {
            return res.status(400).json({ message: 'Invalid report ID' })
        }

        const interviewReport = await interviewReportModel.findOne({ _id: interviewReportId, user: req.user.id })

        if (!interviewReport) {
            return res.status(404).json({ message: 'Interview report not found.' })
        }

        const { resume, jobDescription, selfDescription } = interviewReport
        const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename=resume_${interviewReportId}.pdf`
        })

        return res.send(pdfBuffer)
    } catch (error) {
        logger.error(`generateResumePdfController failed: ${error.message}`)
        return res.status(500).json({ message: 'Failed to generate resume PDF' })
    }
}

module.exports = {
    generateInterviewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}
