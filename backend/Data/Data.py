import aiohttp
import asyncio
import os
import json
import datetime
import aiomysql
from dotenv import load_dotenv
from jsonpath_ng.ext import parse
import schedule

load_dotenv()

API_KEY = os.getenv("API_KEY")

DB_CONFIG = {
    "host": os.getenv("DB_HOST"),
    "user": os.getenv("DB_USER"),
    "password": os.getenv("DB_PASSWORD"),
    "db": os.getenv("DB_NAME"),
    "autocommit": False
}

# -----------------------------
# SAFE JSON PATH
# -----------------------------
async def get_val(path, obj):
    try:
        matches = parse(path).find(obj)
        return matches[0].value if matches else None
    except:
        return None


# -----------------------------
# REQUEST API
# -----------------------------
async def RequestAll():
    url = "https://epi-api.welovedevs.com/v1?page=0&size=100"

    headers = {
        "X-API-Key": API_KEY,
        "accept": "application/json"
    }

    all_data = []

    async with aiohttp.ClientSession(headers=headers) as session:

        async with session.get(url) as response:

            if response.status != 200:
                print("API ERROR:", response.status)
                return

            data_json = await response.json()
            totalcount = data_json.get("totalCount", 0)
            pages = (totalcount // 100) + 1

            print(f"Total offers: {totalcount}")

            for i in range(pages):
                await asyncio.sleep(1)
                new_url = f"https://epi-api.welovedevs.com/v1?page={i}&size=100"

                async with session.get(new_url) as r:

                    if r.status != 200:
                        print(f"Page {i} error:", r.status)
                        continue

                    data = await r.json()
                    offers = data.get("values", [])

                    print(f"Page {i} -> {len(offers)} offers")

                    for offer in offers:

                        company_id = await get_val("$.companyId", offer)
                        company_name = await get_val("$.smallCompany.companyName", offer)

                        if not company_name:
                            continue

                        entreprise = {
                            "id": company_id,
                            "name": company_name,
                            "seo": await get_val("$.smallCompany.seoAlias", offer),
                            "type": await get_val("$.smallCompany.companyTypeExplicit", offer),
                            "sectors": await get_val("$.smallCompany.sectors", offer),
                            "location": await get_val("$.formattedPlaces", offer),
                            "lat": await get_val("$.lat", offer),
                            "lng": await get_val("$.lng", offer)
                        }

                        offer_data = {
                            "company_id": company_id,
                            "title": await get_val("$.title", offer),
                            "description": await get_val("$.descriptionPreview", offer),
                            "country": await get_val("$.details.locale", offer),
                            "remote_days": await get_val("$.details.remotePolicy.daysPerWeek", offer),
                            "remote_frequency": await get_val("$.details.remotePolicy.frequency", offer),
                            "experience": await get_val("$.details.requiredExperience", offer),
                            "currency": await get_val("$.details.salary.currency", offer),
                            "salary_max": await get_val("$.details.salary.max", offer),
                            "salary_min": await get_val("$.details.salary.min", offer),
                            "contract": await get_val("$.contractTypes", offer),
                            "recurrence": await get_val("$.details.salary.recurrence", offer),
                            "type": await get_val("$.profession.algoliaKeyword", offer),
                            "english_name": await get_val("$.profession.langContent.en.displayName", offer),
                            "french_name": await get_val("$.profession.langContent.fr.displayName", offer),
                            "skills": await get_val("$.skillsList", offer),
                            "ranking": await get_val("$.ranking", offer)
                        }

                        if offer_data["title"] is None:
                            continue

                        all_data.append({
                            "entreprise": entreprise,
                            "offer": offer_data
                        })

    await save_to_db(all_data)

    with open("data.json", "w", encoding="utf-8") as f:
        json.dump(all_data, f, indent=4, ensure_ascii=False)


# -----------------------------
# SAVE TO DB
# -----------------------------
async def save_to_db(all_data):

    if len(all_data) == 0:
        print("No data to insert")
        return

    connection = await aiomysql.connect(**DB_CONFIG)

    async with connection.cursor() as cur:

        for item in all_data:

            ent = item["entreprise"]
            off = item["offer"]

            # ---------------- COMPANY ----------------
            await cur.execute(
                "SELECT id FROM entreprises WHERE name=%s",
                (ent["name"],)
            )

            row = await cur.fetchone()

            if row:
                company_id = row[0]
            else:
                await cur.execute("""
                    INSERT INTO entreprises
                    (company_id_API, name, seo_alias, company_type, sectors, location, latitude, longitude)
                    VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
                """, (
                    ent["id"],
                    ent["name"],
                    ent["seo"],
                    ent["type"],
                    json.dumps(ent["sectors"]),
                    json.dumps(ent["location"]),
                    ent["lat"],
                    ent["lng"]
                ))

                company_id = cur.lastrowid

            # ---------------- OFFER ----------------
            try:
                await cur.execute("""
                    INSERT INTO offres (
                        company_id,
                        title,
                        description,
                        Type_de_contract,
                        created_at,
                        published_at,
                        updated_at,
                        country,
                        remote_days,
                        remote_frequency,
                        experience,
                        salary_min,
                        salary_max,
                        salary_currency,
                        recurrence,
                        type_alegoria,
                        english_name,
                        french_name,
                        skills,
                        ranking
                    )
                    VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
                """, (
                    company_id,
                    off["title"],
                    off["description"],
                    json.dumps(off["contract"]),
                    None,
                    None,
                    None,
                    off["country"],
                    off["remote_days"],
                    off["remote_frequency"],
                    off["experience"],
                    off["salary_min"],
                    off["salary_max"],
                    off["currency"],
                    off["recurrence"],
                    off["type"],
                    off["english_name"],
                    off["french_name"],
                    json.dumps(off["skills"]),
                    off["ranking"]
                ))

            except Exception as e:
                print("Insert offer error:", e)
                continue

        await connection.commit()

    connection.close()
    print("DB updated")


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
schedule.every().day.at("12:00").do(start)
schedule.every().day.at("00:00").do(start)

if __name__ == "__main__":

    start()

    while True:
        schedule.run_pending()