import asyncio
import os
import aiohttp
from dotenv import load_dotenv
from prisma import Prisma
import json

load_dotenv()
API_KEY = os.getenv('API_KEY')

async def RequestAll():
    url = "https://epi-api.welovedevs.com/v1?page=0&size=10"
    headers = {
        "X-API-Key": f"{API_KEY}",
        "accept": "application/json"
    }
    text = ""
    await asyncio.sleep(1)
    async with aiohttp.ClientSession(headers=headers) as session:
        async with session.get(url=url) as response:
            await asyncio.sleep(1)
            if response.status == 200:
                data_json = await response.json()
                totalcount = data_json["totalCount"]
                pages = totalcount//100
                for i in range(pages):
                    new_url = f"https://epi-api.welovedevs.com/v1?page={i}&size=100"
                    await asyncio.sleep(1)
                    async with session.get(url=new_url) as new_response:
                        print("bon")
                        new_json = await new_response.json()
                        text += json.dumps(new_json,sort_keys=True, indent=4)
                f = open("text.json", "wt")
                f.write(text)
                print(os.getcwd())    
            else:
                print(f"Erreur : {response}")

if __name__ == '__main__':
    asyncio.run(RequestAll())