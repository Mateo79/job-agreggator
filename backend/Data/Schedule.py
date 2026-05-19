import aiohttp
import asyncio
import os
import json
import datetime
import aiomysql
from dotenv import load_dotenv
from jsonpath_ng.ext import parse
import schedule
from Data import RequestAll


# -----------------------------
# RUN
# -----------------------------

def start():
    try:
        asyncio.run(RequestAll())
    except Exception as e:
        print("error:", e)

# -----------------------------
# SCHEDULER
# -----------------------------

schedule.every().day.at("04:00").do(start)

if __name__ == "__main__":
    start()
    while True:
        schedule.run_pending()