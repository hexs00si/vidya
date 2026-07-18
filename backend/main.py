from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os

load_dotenv()

VAANI_API_KEY = os.getenv("VAANI_API_KEY")
AGENT_ID = os.getenv("AGENT_ID")

app = FastAPI(title="Vidya Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CallRequest(BaseModel):
    phone: str
    name: str


def normalise_phone(phone: str) -> str:
    phone = phone.strip()
    if phone.startswith("+"):
        return phone
    if phone.startswith("0"):
        return "+91" + phone[1:]
    digits = "".join(c for c in phone if c.isdigit())
    if len(digits) == 10:
        return "+91" + digits
    return "+" + digits


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/api/call")
async def trigger_call(body: CallRequest):
    from vaani_sdk import VaaniClient, AuthenticationError, InsufficientBalanceError, VaaniError

    phone = normalise_phone(body.phone)
    name = body.name or "UPSC Aspirant"

    client = VaaniClient(api_key=VAANI_API_KEY)

    try:
        result = client.trigger_call(
            agent_id=AGENT_ID,
            contact_number=phone,
            name=name,
            metadata={"student_name": name},
        )
        return {"success": True, "call_id": result.call_id, "phone": phone}
    except AuthenticationError as e:
        raise HTTPException(status_code=401, detail=str(e))
    except InsufficientBalanceError as e:
        raise HTTPException(status_code=402, detail=str(e))
    except VaaniError as e:
        raise HTTPException(status_code=500, detail=str(e))
