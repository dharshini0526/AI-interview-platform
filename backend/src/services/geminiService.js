const {GoogleGenAI}=require("@google/genai");


const ai=new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
});
const generateQuestions=async(
    company,
    role,
    difficulty,
    numberOfQuestions
)=>{
    try{
        const prompt=`Generate ${numberOfQuestions} TECHNICAL interview questions for a ${role} position at ${company}.

                Difficulty: ${difficulty}

                Requirements:
                - Include Data Structures & Algorithms questions.
                - Include Core CS concepts (OS, DBMS, CN, OOP).
                - Include JavaScript/Node.js if relevant.
                - Do NOT include behavioral or HR questions.
                - Do NOT include coding solutions.
                - Return ONLY a JSON array of strings.
        `;
        const response=await ai.models.generateContent({
            model:"gemini-2.5-flash",
            contents:prompt
        })
        let text=response.text;
        text = text.replace(/```json/g, "")
           .replace(/```/g, "")
           .trim();
    return JSON.parse(text);
    }
    catch(error){
        throw new Error("Failed to generate AI questions");
    }
}

const evaluateAnswersWithAI=async(question,answer)=>{
    const prompt = `
        You are an interview evaluator.

        Question:
        ${question}

        Candidate Answer:
        ${answer}

        Evaluate the answer.

        Return ONLY valid JSON in this format:

        {
        "score": 8,
        "feedback": "Your feedback here"
        }

        Do not return markdown.
        Do not use \`\`\`.
    `;
    const response=await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    });
    let text=response.text;
    text = text.replace(/```json/g, "")
           .replace(/```/g, "")
           .trim();
    return JSON.parse(text);

}

module.exports={generateQuestions,evaluateAnswersWithAI};