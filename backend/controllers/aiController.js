const Employee = require('../models/Employee');

const recommendAction = async (req, res) => {
  try {
    const { employeeIds } = req.body;
    
    if (!employeeIds || employeeIds.length === 0) {
      return res.status(400).json({ message: 'No employees provided for analysis' });
    }

    const employees = await Employee.find({ _id: { $in: employeeIds } });
    
    if (employees.length === 0) {
      return res.status(404).json({ message: 'Employees not found' });
    }

    const employeesData = employees.map(emp => 
      `Name: ${emp.name}, Department: ${emp.department}, Skills: ${emp.skills.join(', ')}, Performance Score: ${emp.performanceScore}/100, Experience: ${emp.experience} years`
    ).join('\n');

    const prompt = `
You are an expert HR and AI Analytics Assistant. Analyze the following employee data:
${employeesData}

Based on the data, provide actionable recommendations including:
1. Promotion Recommendation: Suggest promotions for high performers (score > 85, exp > 2).
2. Training Suggestions: Identify missing skills or suggest skill enhancements based on their current skills and department.
3. Employee Ranking: If multiple employees are provided, rank them based on overall value and performance.
4. AI Feedback Generation: Provide a brief performance feedback (e.g., improvement feedback for low scores).

Format the output strictly as a JSON array where each object corresponds to an employee and has these fields:
"employeeName": string,
"promotionRecommendation": string,
"trainingSuggestions": string,
"aiFeedback": string,
"ranking": number (if multiple, otherwise 1)
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: "You output strictly JSON format. Output a JSON object with a 'recommendations' key containing an array of employee recommendations."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });

    const data = await response.json();

    if (data.choices && data.choices[0]) {
      let aiAnalysisStr = data.choices[0].message.content;
      try {
        const parsed = JSON.parse(aiAnalysisStr);
        const recommendations = parsed.recommendations || parsed;
        res.json({ recommendations });
      } catch (parseError) {
        console.error('Failed to parse AI response:', aiAnalysisStr);
        res.status(500).json({ message: 'AI returned invalid format', error: aiAnalysisStr });
      }
    } else {
       res.status(500).json({ message: 'Invalid response from OpenRouter API', data });
    }

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { recommendAction };
