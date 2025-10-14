'use server';

import { predictPrice, PredictPriceInput, PredictPriceOutput } from '@/ai/flows/price-prediction';
import { z } from 'zod';

const FormSchema = z.object({
    ticker: z.string(),
    marketNews: z.string().min(10, "Please provide more detailed market news."),
    technicalAnalysis: z.string().min(10, "Please provide more detailed technical analysis."),
});

export type PredictionState = {
    prediction?: PredictPriceOutput;
    error?: string;
}

export async function getPricePrediction(prevState: PredictionState, formData: FormData): Promise<PredictionState> {
    const validatedFields = FormSchema.safeParse({
        ticker: formData.get('ticker'),
        marketNews: formData.get('marketNews'),
        technicalAnalysis: formData.get('technicalAnalysis'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.toString(),
        };
    }

    try {
        const input: PredictPriceInput = validatedFields.data;
        const prediction = await predictPrice(input);
        return { prediction };
    } catch (e: any) {
        return {
            error: e.message || "An unknown error occurred during prediction."
        }
    }
}
