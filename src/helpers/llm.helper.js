// const { OpenAI } = require("openai");

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// });

// const detectLanguage = (prompt) => {
//     const match = prompt.toLowerCase().match(/in\s+(python|java|c\+\+|c#|typescript|php|ruby|rust|swift|kotlin|scala|dart)/);
//     return match ? match[1].charAt(0).toUpperCase() + match[1].slice(1) : "JavaScript";
// };

// const generateCodeFromAI = async (prompt, retries = 3, delay = 1000) => {
//     try {
//         const language = detectLanguage(prompt);
//         // console.log("Detected language:", language);
//         // console.log("Sending prompt to OpenAI:", prompt);

//         const response = await openai.chat.completions.create({
//             model: "gpt-3.5-turbo",
//             messages: [
//                 {
//                     role: "system",
//                     content: `You are a code generation engine. Respond with a complete, valid ${language} code snippet. Do not include explanations, markdown, backticks, or commentary. Return only the code. If the prompt is unclear, assume JavaScript and generate a valid function.`,
//                 },
//                 {
//                     role: "user",
//                     content: prompt,
//                 },
//             ],
//             temperature: 0.3,
//             max_tokens: 400,
//         });

//         const raw = response.choices[0].message.content.trim();
//         // console.log("Raw OpenAI response:", raw);

//         let code = raw;
//         if (raw.startsWith('```') && raw.endsWith('```')) {
//             code = raw.slice(raw.indexOf('\n') + 1, raw.lastIndexOf('```')).trim();
//         }

//         console.log("Parsed code:", code);
//         return code;
//     } catch (error) {
//         console.error("OpenAI Error:", {
//             message: error.message,
//             status: error.response?.status,
//             data: error.response?.data,
//         });

//         if ((error.response?.status === 429 || error.code === 'ETIMEDOUT') && retries > 0) {
//             // console.log(`Error (${error.message}), retrying in ${delay}ms... (${retries} retries left)`);
//             await new Promise(resolve => setTimeout(resolve, delay));
//             return generateCodeFromAI(prompt, retries - 1, delay * 2);
//         }

//         throw new Error(`Failed to get response from OpenAI: ${error.message}`);
//     }
// };

// module.exports = {
//     generateCodeFromAI,
// };

// using google gemini api
const { GoogleGenerativeAI } = require("@google/generative-ai");

const detectLanguage = (prompt) => {
    const match = prompt.toLowerCase().match(/in\s+(python|java|c\+\+|c#|typescript|php|ruby|rust|swift|kotlin|scala|dart)/);
    return match ? match[1].charAt(0).toUpperCase() + match[1].slice(1) : "JavaScript";
};

const generateCodeFromAI = async (prompt) => {
    try {
        const language = detectLanguage(prompt);
        console.log(`[${new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" })}] Generating code for prompt: "${prompt}" in language: ${language}`);

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash" });

        const fullPrompt = `Generate a valid ${language} code snippet with example usage. Return only the code and example, no backticks, comments, or explanations. If unclear, use JavaScript and include a function with example.\n\n${prompt}`;

        const result = await model.generateContent(fullPrompt);
        let code = result.response.text().trim();

        if (code.startsWith("```") && code.endsWith("```")) {
            code = code.slice(code.indexOf('\n') + 1, code.lastIndexOf('```')).trim();
        }

        console.log(code);
        return code;
    } catch (error) {
        console.error(`[${new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" })}] Gemini Error: ${error.message}`);
        throw new Error(error.message);
    }
};

module.exports = { generateCodeFromAI };
