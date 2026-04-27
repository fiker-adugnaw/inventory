const Message = require('../models/Message');
const User = require('../models/User');
const { getIO } = require('../socket/socketManager');

exports.sendMessage = async (req, res) => {
    try {
        const { receiverId, content } = req.body;

        if (!content || content.trim().length === 0) {
            return res.status(400).json({ status: 'error', message: 'Message content is required' });
        }

        const message = await Message.create({
            senderId: req.user._id,
            receiverId,
            content
        });

        // Populate sender info for the frontend
        const populatedMessage = await Message.findById(message._id)
            .populate('senderId', 'fullName avatar role');

        // Emit Socket event to receiver
        const io = getIO();
        io.to(`user_${receiverId}`).emit('new_message', populatedMessage);

        res.status(201).json({ status: 'success', data: { message: populatedMessage } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getConversation = async (req, res) => {
    try {
        const { userId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const skip = (page - 1) * limit;

        const messages = await Message.find({
            $or: [
                { senderId: req.user._id, receiverId: userId, isDeletedForSender: false },
                { senderId: userId, receiverId: req.user._id, isDeletedForReceiver: false }
            ]
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

        res.status(200).json({ status: 'success', results: messages.length, data: { messages: messages.reverse() } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getConversations = async (req, res) => {
    try {
        // Aggregate last messages from each conversation
        const conversations = await Message.aggregate([
            {
                $match: {
                    $or: [
                        { senderId: req.user._id, isDeletedForSender: false },
                        { receiverId: req.user._id, isDeletedForReceiver: false }
                    ]
                }
            },
            { $sort: { createdAt: -1 } },
            {
                $group: {
                    _id: {
                        $cond: [
                            { $gt: ['$senderId', '$receiverId'] },
                            { s: '$senderId', r: '$receiverId' },
                            { s: '$receiverId', r: '$senderId' }
                        ]
                    },
                    lastMessage: { $first: '$$ROOT' }
                }
            },
            { $sort: { 'lastMessage.createdAt': -1 } }
        ]);

        // Populate user details for each conversation
        const results = await Promise.all(conversations.map(async (conv) => {
            const otherUserId = conv.lastMessage.senderId.toString() === req.user._id.toString() 
                ? conv.lastMessage.receiverId 
                : conv.lastMessage.senderId;
            
            const otherUser = await User.findById(otherUserId).select('fullName avatar role');
            
            // Get unread count for this specific conversation
            const unreadCount = await Message.countDocuments({
                senderId: otherUserId,
                receiverId: req.user._id,
                isRead: false
            });

            return {
                otherUser,
                lastMessage: conv.lastMessage,
                unreadCount
            };
        }));

        res.status(200).json({ status: 'success', data: { conversations: results } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.markAsRead = async (req, res) => {
    try {
        await Message.updateMany(
            { senderId: req.params.senderId, receiverId: req.user._id, isRead: false },
            { isRead: true, readAt: Date.now() }
        );

        res.status(200).json({ status: 'success', message: 'Messages marked as read' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getUnreadCount = async (req, res) => {
    try {
        const count = await Message.countDocuments({ receiverId: req.user._id, isRead: false });
        res.status(200).json({ status: 'success', data: { count } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.deleteMessage = async (req, res) => {
    try {
        const message = await Message.findById(req.params.messageId);
        if (!message) return res.status(404).json({ status: 'error', message: 'Message not found' });

        if (message.senderId.toString() === req.user._id.toString()) {
            message.isDeletedForSender = true;
        } else if (message.receiverId.toString() === req.user._id.toString()) {
            message.isDeletedForReceiver = true;
        }

        await message.save();
        res.status(200).json({ status: 'success', message: 'Message deleted' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};
