const Document = require('../models/Document');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

exports.uploadDocument = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ status: 'error', message: 'No file uploaded' });

        const document = await Document.create({
            title: req.body.title || req.file.originalname,
            description: req.body.description,
            type: req.body.type || 'OTHER',
            fileUrl: req.file.path,
            fileName: req.file.filename,
            ownerId: req.user._id,
            mimeType: req.file.mimetype,
            fileSize: req.file.size
        });

        res.status(201).json({ status: 'success', data: { document } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.shareDocument = async (req, res) => {
    try {
        const { email, permission } = req.body;
        const document = await Document.findOne({ _id: req.params.id, ownerId: req.user._id });
        
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });

        const userToShareWith = await User.findOne({ email });
        if (!userToShareWith) return res.status(404).json({ status: 'error', message: 'User not found' });

        // Add to sharedWith array if not already there
        const alreadyShared = document.sharedWith.find(s => s.userId.toString() === userToShareWith._id.toString());
        if (alreadyShared) return res.status(400).json({ status: 'error', message: 'Already shared with this user' });

        document.sharedWith.push({ userId: userToShareWith._id, permission: permission || 'view' });
        await document.save();

        res.status(200).json({ status: 'success', message: 'Document shared successfully' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getSharedWithMe = async (req, res) => {
    try {
        const documents = await Document.find({
            'sharedWith.userId': req.user._id
        }).populate('ownerId', 'fullName email role');

        res.status(200).json({ status: 'success', results: documents.length, data: { documents } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.searchDocuments = async (req, res) => {
    try {
        const { q, type } = req.query;
        const filter = {
            $or: [
                { ownerId: req.user._id },
                { 'sharedWith.userId': req.user._id }
            ]
        };

        if (q) filter.title = { $regex: q, $options: 'i' };
        if (type && type !== 'ALL') filter.type = type;

        const documents = await Document.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ status: 'success', results: documents.length, data: { documents } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.deleteDocument = async (req, res) => {
    try {
        const document = await Document.findOne({ _id: req.params.id, ownerId: req.user._id });
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });

        // Delete physical file
        if (fs.existsSync(document.fileUrl)) {
            fs.unlinkSync(document.fileUrl);
        }

    await Document.deleteOne({ _id: document._id });
        res.status(200).json({ status: 'success', message: 'Document removed from vault' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getDocuments = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const documents = await Document.find({
            $or: [{ ownerId: req.user._id }, { 'sharedWith.userId': req.user._id }]
        })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

        res.status(200).json({ status: 'success', results: documents.length, data: { documents } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getDocumentById = async (req, res) => {
    try {
        const document = await Document.findOne({
            _id: req.params.id,
            $or: [{ ownerId: req.user._id }, { 'sharedWith.userId': req.user._id }]
        });
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });
        res.status(200).json({ status: 'success', data: { document } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.updateDocument = async (req, res) => {
    try {
        const { title, description, type } = req.body;
        const document = await Document.findOneAndUpdate(
            { _id: req.params.id, ownerId: req.user._id },
            { title, description, type },
            { new: true }
        );
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });
        res.status(200).json({ status: 'success', data: { document } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getTemplates = async (req, res) => {
    try {
        const templates = [
            { id: 'power-of-attorney', name: 'Power of Attorney', category: 'General' },
            { id: 'rental-agreement', name: 'Rental Agreement', category: 'Property' },
            { id: 'business-contract', name: 'Business Contract', category: 'Business' },
            { id: 'will-testament', name: 'Will & Testament', category: 'Estate' },
        ];
        res.status(200).json({ status: 'success', data: { templates } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.createFromTemplate = async (req, res) => {
    try {
        const document = await Document.create({
            title: `Document from template ${req.params.templateId}`,
            type: 'OTHER',
            ownerId: req.user._id,
            fileUrl: '',
            fileName: 'template-document',
        });
        res.status(201).json({ status: 'success', data: { document } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.revokeAccess = async (req, res) => {
    try {
        const document = await Document.findOne({ _id: req.params.id, ownerId: req.user._id });
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });

        document.sharedWith = document.sharedWith.filter(
            s => s.userId.toString() !== req.params.userId
        );
        await document.save();
        res.status(200).json({ status: 'success', message: 'Access revoked' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.verifyDocument = async (req, res) => {
    try {
        const document = await Document.findByIdAndUpdate(
            req.params.id,
            { isVerified: true, verifiedBy: req.user._id, verifiedAt: Date.now() },
            { new: true }
        );
        if (!document) return res.status(404).json({ status: 'error', message: 'Document not found' });
        res.status(200).json({ status: 'success', data: { document } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};