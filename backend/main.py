from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from cricket_api import get_live_matches
