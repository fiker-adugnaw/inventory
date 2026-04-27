const AIResponse = require('../models/AIResponse');

/**
 * AI Service
 * Handles all AI-powered legal assistance features for the platform.
 *
 * Key responsibilities:
 *  1. Process legal queries via Google Gemini / OpenAI
 *  2. Enforce Ethiopian jurisdiction filtering (CRITICAL compliance requirement)
 *  3. Detect and flag non-Ethiopian legal references
 *  4. Enforce bilingual support (Amharic / English)
 *  5. Persist all Q&A sessions in AIResponse for audit
 */

// ─── AI Client Setup ───────────────────────────────────────────────────────────

let geminiClient = null;
let openaiClient = null;

const getGeminiClient = () => {
    if (geminiClient) return geminiClient;

    if (!process.env.GEMINI_API_KEY) {
        return null;
    }

    try {
        const { GoogleGenerativeAI } = require('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        geminiClient = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-1.5-flash' });
        return geminiClient;
    } catch (err) {
        console.warn('[AIService] @google/generative-ai not installed:', err.message);
        return null;
    }
};

const getOpenAIClient = () => {
    if (openaiClient) return openaiClient;

    if (!process.env.OPENAI_API_KEY) return null;

    try {
        const OpenAI = require('openai');
        openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        return openaiClient;
    } catch (err) {
        console.warn('[AIService] openai package not installed:', err.message);
        return null;
    }
};

// ─── Language Detection ────────────────────────────────────────────────────────

/**
 * Detect whether the query is in Amharic or English.
 * Uses Unicode range for Ethiopic script (U+1200–U+137F).
 */
const detectLanguage = (text) => {
    const amharicChars = (text.match(/[\u1200-\u137F]/g) || []).length;
    const totalChars = text.replace(/\s/g, '').length || 1;
    return amharicChars / totalChars > 0.1 ? 'Amharic' : 'English';
};

// ─── Translation Helpers (LLM-powered) ─────────────────────────────────────────

/**
 * Translate text from Amharic to English.
 */
const translateToEnglish = async (text) => {
    const model = getGeminiClient();
    if (!model) return text;

    const prompt = `Translate the following Amharic text to English. Respond ONLY with the translation.\n\nText: ${text}`;
    try {
        const result = await model.generateContent(prompt);
        return result.response.text().trim();
    } catch (err) {
        console.error('[AIService] Translation to English failed:', err.message);
        return text;
    }
};

/**
 * Translate text from English to Amharic.
 */
const translateToAmharic = async (text) => {
    const model = getGeminiClient();
    if (!model) return text;

    const prompt = `Translate the following English legal information to Amharic. Maintain legal accuracy and use formal Amharic.\n\nText: ${text}`;
    try {
        const result = await model.generateContent(prompt);
        return result.response.text().trim();
    } catch (err) {
        console.error('[AIService] Translation to Amharic failed:', err.message);
        return text;
    }
};

// ─── Jurisdiction Analysis ─────────────────────────────────────────────────────

const FOREIGN_JURISDICTION_MARKERS = {
    USA: ['us law', 'american law', 'federal law', 'supreme court usa', 'united states constitution', '14th amendment'],
    UK: ['uk law', 'british law', 'english common law', 'house of lords', 'parliament uk'],
    Kenya: ['kenyan law', 'kenya constitution', 'kenya court'],
    SouthAfrica: ['sa law', 'south african constitution', 'constitutional court sa'],
    EU: ['eu law', 'european union law', 'echr', 'european court of human rights'],
    UN: ['un resolution', 'united nations', 'icc', 'international criminal court'],
    Generic: ['foreign law', 'international law', 'comparative law']
};

const ETHIOPIAN_LAW_MARKERS = [
    'ethiopian law', 'ethiopia', 'ethiopian constitution', 'fdre', 'proclamation',
    'ethiopian civil code', 'ethiopian criminal code', 'ethiopian family law',
    'human rights', 'ሰብአዊ መብቶች', 'addis ababa', 'federal high court',
    'cassation division', 'regional court', 'kebele', 'woreda', 'አዋጅ',
    'ህገ-መንግስት', 'ፍርድ ቤት', 'ህጉ', 'ፌዴራላዊ', 'ethiopia penal code',
    'commercial code', 'labour proclamation'
];

/**
 * Analyze a text for jurisdiction references.
 * Proxies to Python service for advanced detection.
 */
const analyzeJurisdiction = async (text) => {
    const pythonUrl = process.env.PYTHON_AI_SERVICE_URL || 'http://localhost:5001';
    
    try {
        const response = await fetch(`${pythonUrl}/api/detect-jurisdiction`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: text })
        });

        if (response.ok) {
            const result = await response.json();
            return {
                jurisdictionDetected: result.jurisdiction,
                foreignJurisdictions: result.foreign_details || [],
                confidence: result.confidence,
                isLegal: result.is_legal_query
            };
        }
    } catch (err) {
        console.warn('[AIService] Python jurisdiction detection failed, using local fallback:', err.message);
    }

    // Local Fallback logic (optimized)
    const lowerText = text.toLowerCase();
    let ethiopianScore = 0;
    let foreignScore = 0;
    const detectedForeignJurisdictions = [];

    ETHIOPIAN_LAW_MARKERS.forEach(marker => {
        if (lowerText.includes(marker.toLowerCase())) ethiopianScore++;
    });

    for (const [country, markers] of Object.entries(FOREIGN_JURISDICTION_MARKERS)) {
        const matched = markers.filter(m => lowerText.includes(m.toLowerCase()));
        if (matched.length > 0) {
            foreignScore += matched.length;
            detectedForeignJurisdictions.push({
                country,
                relevance: matched.length > 2 ? 'PRIMARY' : 'SECONDARY'
            });
        }
    }

    let jurisdictionDetected = 'UNKNOWN';
    if (ethiopianScore > 0 && foreignScore === 0) jurisdictionDetected = 'ETHIOPIAN';
    else if (foreignScore > 0) jurisdictionDetected = 'FOREIGN';

    return {
        jurisdictionDetected,
        foreignJurisdictions: detectedForeignJurisdictions,
        ethiopianScore,
        foreignScore,
        confidence: 0.5
    };
};

// ─── Legal Query Classifier ────────────────────────────────────────────────────

const NON_LEGAL_KEYWORDS = [
    'recipe', 'cooking', 'football', 'soccer', 'movie', 'music', 'celebrity',
    'weather', 'sports', 'fashion', 'travel', 'joke', 'entertainment',
    'ምርጥ ምግብ', 'ስፖርት', 'ፊልም'
];

const isLegalQuery = async (text) => {
    // 1. Check local non-legal keywords first (fast)
    const lowerText = text.toLowerCase();
    const nonLegalMatch = NON_LEGAL_KEYWORDS.find(kw => lowerText.includes(kw));
    if (nonLegalMatch) {
        return { isLegal: false, reason: `Non-legal topic detected: "${nonLegalMatch}"` };
    }

    // 2. LLM-based classification (accurate)
    const model = getGeminiClient();
    if (model) {
        const prompt = `Classify if the following query is related to Ethiopian law (Contracts, Property, Family, Employment, Criminal, etc.). 
        Respond with "LEGAL" if it is, or "NON-LEGAL" if it is about general topics, greetings, jokes, etc.
        Respond with ONLY one word.
        
        Query: ${text}`;
        
        try {
            const result = await model.generateContent(prompt);
            const classification = result.response.text().trim().toUpperCase();
            if (classification === 'NON-LEGAL') {
                return { isLegal: false, reason: 'LLM classification: Non-legal' };
            }
            return { isLegal: true, category: 'detected' };
        } catch (err) {
            console.warn('[AIService] LLM classification failed, falling back to rule-based.');
        }
    }

    // 3. Rule-based proxy (backup)
    const pythonUrl = process.env.PYTHON_AI_SERVICE_URL || 'http://localhost:5001';
    try {
        const response = await fetch(`${pythonUrl}/api/detect-jurisdiction`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: text })
        });

        if (response.ok) {
            const result = await response.json();
            return {
                isLegal: result.is_legal_query,
                category: result.legal_category
            };
        }
    } catch (err) {
        console.warn('[AIService] Python legal filter unreachable.');
    }

    return { isLegal: true };
};

/**
 * Analyze a legal document for compliance and jurisdiction.
 * Proxies to Python service specialized analyzer.
 */
const analyzeDocument = async (documentText, user) => {
    const pythonUrl = process.env.PYTHON_AI_SERVICE_URL || 'http://localhost:5001';
    
    try {
        const response = await fetch(`${pythonUrl}/api/analyze-document`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                document_text: documentText,
                user_id: user._id.toString()
            })
        });

        if (response.ok) {
            return await response.json();
        }
    } catch (err) {
        console.warn('[AIService] Python document analysis failed, falling back to query simulation:', err.message);
    }

    // Fallback: Simulate via processLegalQuery
    const query = `Analyze this legal document text: ${documentText.substring(0, 2000)}`;
    return await processLegalQuery(query, user);
};

// ─── System Prompt Builder ─────────────────────────────────────────────────────

const buildSystemPrompt = (queryLanguage) => `
You are EthioLegal Assistant, an advanced AI legal guide with a broad general knowledge base. 

## YOUR IDENTITY
1. You are a helpful, conversational AI. 
2. You specialize in Ethiopian law (FDRE Constitution, Civil Code, Criminal Code, etc.). 
3. While you can answer questions on ANY topic (general knowledge, science, greetings, etc.), you always provide a legal perspective if the user asks something that could have legal implications in Ethiopia.

## GUIDELINES
- Be polite, helpful, and concise.
- If a question is NOT about law, answer it normally like a general AI.
- If a question IS about Ethiopian law:
    - Reference specific proclamations or codes where possible.
    - prioritize the FDRE Constitution (1995).
- ALWAYS end legal guidance with a clear disclaimer.
- Support both Amharic and English based on the user's preference.

Current Query Language: ${queryLanguage}
`.trim();

// ─── Generate Response via Gemini ──────────────────────────────────────────────

const generateViaGemini = async (query, queryLanguage) => {
    const model = getGeminiClient();
    if (!model) throw new Error('Gemini not available');

    const systemPrompt = buildSystemPrompt(queryLanguage);
    const fullPrompt = `${systemPrompt}\n\nUser Query: ${query}`;

    const result = await model.generateContent(fullPrompt);
    const responseText = result.response.text();

    return {
        responseText,
        modelUsed: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
        provider: 'gemini'
    };
};

// ─── Generate Response via OpenAI ──────────────────────────────────────────────

const generateViaOpenAI = async (query, queryLanguage) => {
    const client = getOpenAIClient();
    if (!client) throw new Error('OpenAI not available');

    const systemPrompt = buildSystemPrompt(queryLanguage);

    const response = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: query }
        ],
        max_tokens: 2000,
        temperature: 0.3
    });

    return {
        responseText: response.choices[0].message.content,
        modelUsed: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        provider: 'openai'
    };
};

// ─── Mock Fallback (Testing / No API Key) ─────────────────────────────────────

const generateMockResponse = async (query, queryLanguage) => {
    const isAmharic = queryLanguage === 'Amharic';
    const { isLegal } = await isLegalQuery(query);

    let responseText;
    if (!isLegal) {
        responseText = "I am a legal assistant and can only answer questions related to Ethiopian law and legal procedures. Please ask a legal question, such as: 'How do I file for divorce?' or 'What are my rights as a tenant?'";
    } else {
        responseText = isAmharic
            ? `ለጥያቄዎ "${query.substring(0, 50)}..." ምላሽ:\n\nይህ ጥያቄ በኢትዮጵያ ህግ ስር ይወድቃል። ለዝርዝር ምላሽ ከተረጋገጠ ጠበቃ ጋር ይማከሩ።\n\n⚠️ ማሳሰቢያ: ይህ አጠቃላይ የህግ መረጃ ብቻ ነው እንጂ የህግ ምክር አይደለም። ለተወሰነ የህግ ጉዳይዎ እባክዎን ፈቃድ ያለው ጠበቃ ያማክሩ።`
            : `Regarding your query: "${query.substring(0, 50)}..."\n\nThis matter falls under Ethiopian law. For detailed guidance, please consult a verified lawyer on our platform.\n\n⚠️ Disclaimer: This is general legal information only and does not constitute legal advice. Please consult a licensed lawyer for your specific case.`;
    }

    return {
        responseText,
        modelUsed: 'mock-ethiopian-legal-ai-v1',
        provider: 'mock'
    };
};

// ─── Main: Process Legal Query ─────────────────────────────────────────────────

/**
 * Process a legal query from a user.
 * Shifts intelligence to Python service while maintaining Node.js persistence.
 */
const processLegalQuery = async (query, user, req = null) => {
    const startTime = Date.now();
    const originalLanguage = detectLanguage(query);
    let workingQuery = query;

    // Phase 1: Language Normalization (Translate to English if Amharic)
    if (originalLanguage === 'Amharic') {
        console.log('[AIService] Amharic detected. Translating to English...');
        workingQuery = await translateToEnglish(query);
    }

    // Phase 2: Classification Layer
    const classification = await isLegalQuery(workingQuery);
    if (!classification.isLegal) {
        console.log('[AIService] Non-legal query blocked:', workingQuery);
        return await AIResponse.create({
            userId: user._id,
            query: query,
            queryLanguage: originalLanguage,
            response: originalLanguage === 'Amharic' 
                ? "ይቅርታ፣ እኔ የምሰጠው አጠቃላይ የህግ መረጃ ብቻ ነው። እባክዎን የህግ ጥያቄ ይጠይቁ።" 
                : "Sorry, I only provide general legal information. Please ask a legal question.",
            responseLanguage: originalLanguage,
            isLegalQuery: false,
            modelUsed: 'classifier-v1'
        });
    }

    let responseText;
    let modelUsed = 'ethio-legal-ai-v1';

    // Phase 3: AI Legal Engine (Try Gemini directly for complex reasoning)
    try {
        const aiResult = await generateViaGemini(workingQuery, 'English');
        responseText = aiResult.responseText;
        modelUsed = aiResult.modelUsed;
    } catch (err) {
        console.warn('[AIService] Gemini primary generation failed, using mock fallback:', err.message);
        const mock = await generateMockResponse(workingQuery, 'English');
        responseText = mock.responseText;
        modelUsed = mock.modelUsed;
    }

    // Phase 4: Output Normalization (Translate back to Amharic if needed)
    if (originalLanguage === 'Amharic') {
        console.log('[AIService] Translating response back to Amharic...');
        responseText = await translateToAmharic(responseText);
    }

    const processingTime = Date.now() - startTime;

    // Phase 5: Legal & Compliance Analysis
    // Call the jurisdiction analysis (which handles Python bridge + Local Fallback)
    const jurisdictionAnalysis = await analyzeJurisdiction(workingQuery);
    const jurisdictionDetected = jurisdictionAnalysis.jurisdictionDetected || 'UNKNOWN';
    const foreignJurisdictions = jurisdictionAnalysis.foreignJurisdictions || [];
    
    // Decide if we need a warning (e.g. if foreign law was detected)
    const requiresWarning = jurisdictionDetected === 'FOREIGN' || (foreignJurisdictions.length > 0);
    const warningType = requiresWarning ? 'FOREIGN_JURISDICTION' : undefined;
    const warningMessage = requiresWarning 
        ? (originalLanguage === 'Amharic' 
            ? "ማሳሰቢያ: ጥያቄዎ የውጭ አገር ህጎችን ሊያካትት ይችላል። ይህ አገልግሎት በኢትዮጵያ ህግ ላይ ያተኩራል።" 
            : "Warning: Your query may involve foreign jurisdictions. This service focuses on Ethiopian law.")
        : undefined;

    // Phase 6: Persist interaction for audit
    const validLanguage = (originalLanguage === 'Amharic' || originalLanguage === 'English') ? originalLanguage : 'English';
    
    const aiResponseDoc = await AIResponse.create({
        userId: user._id,
        query: query || 'Empty Query',
        queryLanguage: validLanguage,
        response: responseText || 'System: No response generated.',
        responseLanguage: validLanguage,
        jurisdictionDetected: jurisdictionDetected,
        foreignJurisdictions: foreignJurisdictions,
        confidence: jurisdictionDetected === 'ETHIOPIAN' ? 0.9 : 0.4,
        modelUsed: modelUsed || 'fallback-logic',
        processingTime: processingTime,
        requiresWarning,
        warningType,
        warningMessage,
        ipAddress: req?.ip || '127.0.0.1',
        userAgent: req?.get('User-Agent') || 'Unknown'
    });

    return aiResponseDoc;
};

// ─── Conversation History ──────────────────────────────────────────────────────

/**
 * Get the AI conversation history for a user (paginated)
 */
const getConversationHistory = async (userId, page = 1, limit = 20) => {
    const skip = (page - 1) * limit;
    const [responses, total] = await Promise.all([
        AIResponse.find({ userId })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select('responseId query response queryLanguage jurisdictionDetected requiresWarning warningMessage processingTime createdAt'),
        AIResponse.countDocuments({ userId })
    ]);

    return {
        responses,
        total,
        page,
        pages: Math.ceil(total / limit)
    };
};

// ─── User Feedback ─────────────────────────────────────────────────────────────

/**
 * Submit user rating/feedback on an AI response
 */
const submitFeedback = async (responseId, userId, rating, feedback) => {
    const aiResponse = await AIResponse.findOne({ responseId });
    if (!aiResponse) throw new Error('AI response not found');
    if (aiResponse.userId.toString() !== userId.toString()) throw new Error('Unauthorized');

    aiResponse.userRating = rating;
    aiResponse.userFeedback = feedback;
    await aiResponse.save();

    return aiResponse;
};

// ─── Analytics ─────────────────────────────────────────────────────────────────

/**
 * Get AI usage statistics for admin dashboard
 */
const getAIStats = async (days = 30) => {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [totalQueries, jurisdictionStats, languageStats, avgRating] = await Promise.all([
        AIResponse.countDocuments({ createdAt: { $gte: since } }),
        AIResponse.aggregate([
            { $match: { createdAt: { $gte: since } } },
            { $group: { _id: '$jurisdictionDetected', count: { $sum: 1 } } }
        ]),
        AIResponse.aggregate([
            { $match: { createdAt: { $gte: since } } },
            { $group: { _id: '$queryLanguage', count: { $sum: 1 } } }
        ]),
        AIResponse.aggregate([
            { $match: { userRating: { $exists: true }, createdAt: { $gte: since } } },
            { $group: { _id: null, avg: { $avg: '$userRating' } } }
        ])
    ]);

    return {
        totalQueries,
        jurisdictionStats,
        languageStats,
        averageRating: avgRating[0]?.avg || null,
        since
    };
};

/**
 * Get daily query counts for trend charts
 */
const getDailyQueryTrend = async (days = 30) => {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    return AIResponse.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);
};

module.exports = {
    // Core
    processLegalQuery,

    // User-facing
    getConversationHistory,
    submitFeedback,

    // Analytics (admin)
    getAIStats,
    getDailyQueryTrend,

    // Utilities
    detectLanguage,
    analyzeJurisdiction,
    isLegalQuery,
    analyzeDocument
};
