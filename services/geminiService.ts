import { GoogleGenAI, Type, Schema } from "@google/genai";
import { DailyMealPlan, ScreeningData, CellularData, LifestyleData, CellularAnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Constants for models
const MODEL_CHAT = 'gemini-2.5-flash';
const MODEL_VISION = 'gemini-2.5-flash-image';
const MODEL_REASONING = 'gemini-3-pro-preview';

/**
 * Sends a text message to the AI, potentially with an image for analysis.
 */
export const sendChatMessage = async (
  message: string,
  imageBase64?: string,
  mimeType: string = 'image/jpeg'
): Promise<string> => {
  try {
    const parts: any[] = [{ text: message }];

    let modelName = MODEL_CHAT;

    if (imageBase64) {
      // If there's an image, switch to a vision-capable model
      modelName = MODEL_VISION;
      parts.unshift({
        inlineData: {
          data: imageBase64,
          mimeType: mimeType,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: { parts },
      config: {
        systemInstruction: "你是一位名为 Dr. Ai (爱医生) 的专家级健康和健身顾问。你就营养、运动和心理健康提供鼓励性的、科学准确的（但通俗易懂的）建议。回复要简洁且有帮助。请始终使用中文回复。",
      }
    });

    return response.text || "抱歉，我无法生成回复。";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "抱歉，连接健康助手时出现错误，请重试。";
  }
};

/**
 * Generates a structured meal plan using JSON schema.
 */
export const generateMealPlan = async (preferences: string): Promise<DailyMealPlan[]> => {
  try {
    const prompt = `根据以下偏好制定1天的膳食计划: ${preferences}。请返回中文内容。`;
    
    // Define Schema for structured output
    const mealPlanSchema: Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING },
          meals: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                meal: { type: Type.STRING, description: "早餐, 午餐, 晚餐, 或 加餐" },
                calories: { type: Type.NUMBER },
                protein: { type: Type.STRING },
                carbs: { type: Type.STRING },
                fat: { type: Type.STRING },
                description: { type: Type.STRING, description: "食物的简短描述" }
              },
              required: ["meal", "calories", "description"]
            }
          }
        },
        required: ["day", "meals"]
      }
    };

    const response = await ai.models.generateContent({
      model: MODEL_REASONING, // Use a stronger model for structured planning
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mealPlanSchema,
        temperature: 0.5
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DailyMealPlan[];
    }
    throw new Error("Empty response");
  } catch (error) {
    console.error("Error generating meal plan:", error);
    throw error;
  }
};

/**
 * Analyze a food image to estimate calories.
 */
export const analyzeFoodImage = async (imageBase64: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_VISION,
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: 'image/jpeg'
            }
          },
          {
            text: "分析这张食物图片。识别菜肴，估算常量营养素分解（大致）和总热量。保持简短，格式清晰，使用中文回答。"
          }
        ]
      }
    });
    return response.text || "无法分析图片。";
  } catch (error) {
    console.error("Error analyzing food:", error);
    return "分析图片时出错。";
  }
};

/**
 * Analyze major disease risks based on user input.
 */
export const analyzeHealthScreening = async (data: ScreeningData): Promise<string> => {
  try {
    const prompt = `
      作为一名专业的AI医疗顾问，请根据以下用户数据进行重大疾病风险的初步筛查与分析：
      
      - 年龄: ${data.age}
      - 性别: ${data.gender}
      - 家族病史: ${data.history}
      - 生活习惯: ${data.habits}
      - 当前症状/主诉: ${data.symptoms}

      请提供以下格式的详细报告（使用Markdown格式）：
      1. **风险评估**：分析可能存在的健康风险。
      2. **建议检查项目**：建议用户去医院进行的具体检查项目。
      3. **预防与改善建议**：针对生活方式的建议。
      
      **重要声明**：必须在回复的开头和结尾用醒目的方式强调：本分析仅供参考，不能替代专业医生的诊断。如有严重不适请立即就医。
    `;

    const response = await ai.models.generateContent({
      model: MODEL_REASONING, // Reasoning model is best for complex medical synthesis
      contents: prompt,
      config: {
        temperature: 0.3, // Lower temperature for more consistent/conservative medical advice
      }
    });

    return response.text || "无法生成筛查报告。";
  } catch (error) {
    console.error("Error in screening:", error);
    return "生成筛查报告时出错，请稍后重试。";
  }
};

/**
 * Analyze cellular health based on either specific Lab Data OR Lifestyle Data.
 * Returns structured JSON with scores and a markdown report.
 */
export const analyzeCellularHealth = async (
  data: CellularData | LifestyleData, 
  mode: 'lab' | 'lifestyle'
): Promise<CellularAnalysisResult> => {
  try {
    let prompt = "";
    
    if (mode === 'lab') {
      const d = data as CellularData;
      prompt = `
        作为长寿科学专家，分析以下**临床生物标记物数据**：
        - 年龄: ${d.age}
        - NAD+ 水平: ${d.nadLevel}
        - 端粒长度: ${d.telomereLength}
        - CRP (炎症): ${d.crp}
        - 氧化应激: ${d.oxidativeStress}
        
        请评估用户的细胞健康状况。
      `;
    } else {
      const d = data as LifestyleData;
      prompt = `
        作为长寿科学专家，根据以下**生活方式问卷**推断用户的细胞健康状况：
        - 年龄: ${d.age}
        - 睡眠质量: ${d.sleep}
        - 饮食习惯: ${d.diet}
        - 运动频率: ${d.exercise}
        - 压力水平: ${d.stress}
        - 精力水平: ${d.energy}
        
        请根据医学关联性（例如：睡眠差影响端粒，糖摄入高影响线粒体/NAD+）来估算各项细胞指标的得分。
      `;
    }

    prompt += `
      请返回 JSON 格式，包含：
      1. biologicalAge (number): 估算的生物学年龄。
      2. scores (object): 针对以下维度的 0-100 评分 (100为最佳状态)：
         - nad (NAD+水平/线粒体健康)
         - telomere (端粒长度/DNA修复)
         - inflammation (抗炎能力/低CRP)
         - oxidative (抗氧化能力)
         - mitochondria (综合活力)
      3. report (string): 详细的 Markdown 分析报告。包含生物学年龄评估、关键指标解读和针对性的干预建议（营养补充剂如NMN等、生活方式调整）。
      
      语气专业、鼓舞人心。
    `;

    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        report: { type: Type.STRING },
        biologicalAge: { type: Type.NUMBER },
        scores: {
          type: Type.OBJECT,
          properties: {
            nad: { type: Type.NUMBER },
            telomere: { type: Type.NUMBER },
            inflammation: { type: Type.NUMBER },
            oxidative: { type: Type.NUMBER },
            mitochondria: { type: Type.NUMBER }
          },
          required: ["nad", "telomere", "inflammation", "oxidative", "mitochondria"]
        }
      },
      required: ["report", "biologicalAge", "scores"]
    };

    const response = await ai.models.generateContent({
      model: MODEL_REASONING, 
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.4, 
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as CellularAnalysisResult;
    }
    throw new Error("Empty response from AI");

  } catch (error) {
    console.error("Error in cellular analysis:", error);
    throw new Error("分析失败，请检查输入或稍后重试。");
  }
};