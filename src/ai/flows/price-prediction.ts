// Price prediction flow using GenAI.
'use server';

/**
 * @fileOverview Predicts cryptocurrency prices using market news and technical analysis.
 *
 * - predictPrice - A function that handles the price prediction process.
 * - PredictPriceInput - The input type for the predictPrice function.
 * - PredictPriceOutput - The return type for the predictPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPriceInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the cryptocurrency.'),
  marketNews: z.string().describe('Recent market news related to the cryptocurrency.'),
  technicalAnalysis: z.string().describe('Technical analysis data for the cryptocurrency.'),
});
export type PredictPriceInput = z.infer<typeof PredictPriceInputSchema>;

const PredictPriceOutputSchema = z.object({
  predictedPrice: z.number().describe('The predicted price of the cryptocurrency.'),
  confidence: z.number().describe('The confidence level of the prediction (0-1).'),
  rationale: z.string().describe('The rationale behind the price prediction.'),
});
export type PredictPriceOutput = z.infer<typeof PredictPriceOutputSchema>;

export async function predictPrice(input: PredictPriceInput): Promise<PredictPriceOutput> {
  return predictPriceFlow(input);
}

const predictPricePrompt = ai.definePrompt({
  name: 'predictPricePrompt',
  input: {schema: PredictPriceInputSchema},
  output: {schema: PredictPriceOutputSchema},
  prompt: `You are an AI cryptocurrency price prediction expert.

  Analyze the provided market news and technical analysis data to predict the price of the cryptocurrency.
  Provide a confidence level for your prediction (0-1).
  Explain the rationale behind your prediction.

  Cryptocurrency Ticker: {{{ticker}}}
  Market News: {{{marketNews}}}
  Technical Analysis: {{{technicalAnalysis}}}

  Output your prediction in JSON format.
  Ensure that predictedPrice, confidence, and rationale fields are included in the response.
`,
});

const predictPriceFlow = ai.defineFlow(
  {
    name: 'predictPriceFlow',
    inputSchema: PredictPriceInputSchema,
    outputSchema: PredictPriceOutputSchema,
  },
  async input => {
    const {output} = await predictPricePrompt(input);
    return output!;
  }
);
