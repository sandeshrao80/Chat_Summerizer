from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from openai import OpenAI
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables
load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

app = FastAPI(title="AI Chat Summarizer", description="Summarizes customer chat logs using OpenAI", version="1.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body schema
class ChatData(BaseModel):
    customer_name: str
    chat_text: str

@app.post("/summarize")
async def summarize_chat(data: ChatData):
    """
    Summarize a chat conversation between a customer and support agent.
    """
    try:
        prompt = f"""
        Summarize the following customer chat in a concise way, highlighting the issue, tone, and resolution (if any).

        Customer Name: {data.customer_name}
        Chat Transcript:
        {data.chat_text}
        """

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are an AI assistant that summarizes customer support conversations clearly and professionally."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.4,
        )

        summary = response.choices[0].message.content.strip()
        return {"customer_name": data.customer_name, "summary": summary}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def root():
    return {"message": "AI Chat Summarizer API is running!"}
