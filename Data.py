import aiohttp
import asyncio
import os
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.getenv('API_KEY')

async def RequestAll():
    url = "https://epi-api.welovedevs.com/v1?page=0&size=10"
    headers = {
        "X-API-Key": f"{API_KEY}",
        "accept": "application/json"
    }
    async with aiohttp.ClientSession(headers=headers) as session:
        async with session.get(url=url) as response:
            if response.status == 200:
                print("Status:", response.status)
                json = await response.json()
                print("Response:", json)
                try : 
                    currency = {json["values"][i]["details"]["salary"]["currency"]}
                except:
                    currency = ""
                for i in range(len(json["values"])):
                    print(f"Company: {json["values"][i]["smallCompany"]["companyName"]} ;Job(FR): {json["values"][i]["profession"]["langContent"]["fr"]["displayName"]} ; Job(EN): {json["values"][i]["profession"]["langContent"]["en"]["displayName"]} ;Description: \"{json["values"][i]["descriptionPreview"]}\" ;Contract type : {json["values"][i]["contractTypes"]} ;Skill List : {json["values"][i]["skillsList"]} ;Salary: {json["values"][i]["details"]["salary"]["min"]}-{json["values"][i]["details"]["salary"]["max"]}k{currency} per {json["values"][i]["details"]["salary"]["recurrence"]}")
            else :
                print(f"Erreur {response.status}")

print("API_KEY:", API_KEY)
asyncio.run(RequestAll())