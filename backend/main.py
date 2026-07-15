from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
import os

# Load environment variables
load_dotenv()

# Groq Client
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

# FastAPI App
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Interaction(BaseModel):
    hcpName: str
    interactionType: str
    notes: str


class AIRequest(BaseModel):
    prompt: str


# LangGraph State
class ChatState(TypedDict):
    prompt: str
    response: str


# LangGraph Node
def ai_node(state: ChatState):
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": state["prompt"]
            }
        ]
    )

    return {
        "prompt": state["prompt"],
        "response": response.choices[0].message.content
    }


# Build LangGraph
builder = StateGraph(ChatState)

builder.add_node("ai_node", ai_node)

builder.add_edge(START, "ai_node")
builder.add_edge("ai_node", END)

graph = builder.compile()


# Home API
@app.get("/")
def home():
    return {
        "message": "AI CRM HCP Backend Running"
    }


# Save Interaction API
@app.post("/save")
def save_interaction(interaction: Interaction):
    return {
        "message": "Interaction Saved Successfully",
        "data": interaction.model_dump()
    }


# AI API using LangGraph
@app.post("/ai")
def ai_chat(request: AIRequest):

    result = graph.invoke(
        {
            "prompt": request.prompt,
            "response": ""
        }
    )

    return {
        "response": result["response"]
    }