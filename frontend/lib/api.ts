export type PredictResponse = {
  filename?: string;
  predicted_class: string;        // Cat or Dog
  predicted_index?: number;
  confidence: number;             
  confidence_percent: number;     
  probabilities?: {
    Cat?: number;                // 0..1
    Dog?: number;                // 0..1
  };
};

// Sends the image to FastAPI endpoint and returns the JSON result
export async function predictImage(file: File): Promise<PredictResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!baseUrl) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is missing"
    );
  }

  const form = new FormData();
  form.append("file", file); 

  const res = await fetch(`${baseUrl}/classifier/predict`, {
    method: "POST",
    body: form,
  });


  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }

  // Response JSON to JS object
  return (await res.json()) as PredictResponse;
}