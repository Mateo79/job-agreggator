import aiohttp
import asyncio
import os
import aiohttp
import json
from dotenv import load_dotenv
from jsonpath_ng.ext import parse
import datetime
from datetime import timedelta
import schedule


load_dotenv()
API_KEY = os.getenv('API_KEY')

async def get_val(path, obj):
    try:
        matches = parse(path).find(obj)
        return matches[0].value if matches else None
    except:
        return None

async def RequestAll():
    url = "https://epi-api.welovedevs.com/v1?page=0&size=100"
    headers = {
        "X-API-Key": f"{API_KEY}",
        "accept": "application/json"
    }
    all_data = []
    async with aiohttp.ClientSession(headers=headers) as session:
        await asyncio.sleep(1)
        async with session.get(url=url) as response:
            if response.status == 200:
                data_json = await response.json()
                totalcount = data_json["totalCount"]
                pages = (totalcount // 100) + 1
                print(f"Nombre de posts : {totalcount}")
                for i in range(pages):
                    new_url = f"https://epi-api.welovedevs.com/v1?page={i}&size=100"
                    await asyncio.sleep(1)
                    async with session.get(url=new_url) as new_response:
                        if new_response.status == 200:
                            new_json = await new_response.json()
                            offers = new_json.get("values", [])                    
                            for offer in offers:
                                dico_entreprise = {
                                    "ID_entreprise": await get_val("$.companyId", offer),
                                    "Nom_de_la_compagnie": await get_val("$.smallCompany.companyName", offer),
                                    "seoAlias": await get_val("$.smallCompany.seoAlias", offer),
                                    "type_de_entreprise": await get_val("$.smallCompany.companyTypeExplicit", offer),
                                    "secteur_de_entreprise": await get_val("$.smallCompany.sectors", offer),
                                    "Ville": await get_val("$.formattedPlaces", offer),
                                    "latitude": await get_val("$.lat", offer),
                                    "longitude": await get_val("$.lng", offer)
                                }
                                creation = offer.get("createdAt")
                                creation2 = datetime.date.fromtimestamp(creation / 1000000.0) if creation else None
                                Update = offer.get("lastUpdate")
                                Update2 = datetime.date.fromtimestamp(Update / 1000000.0) if Update else None
                                publishDate = offer.get("publishDate", offer)
                                publishDate2 = datetime.date.fromtimestamp(publishDate / 1000000.0) if publishDate else None
                                dico_posts = {
                                    "ID_entreprise": await get_val("$.companyId", offer),
                                    "Titre": await get_val("$.title", offer),
                                    "Description": await get_val("$.descriptionPreview", offer),
                                    "Date_creation": creation2,
                                    "Date_de_publication": publishDate2,
                                    "date_mise_a_jour" : Update2,
                                    "Pays_du_poste": await get_val("$.details.locale", offer),
                                    "Remote_policy": await get_val("$.details.remotePolicy.daysPerWeek", offer),
                                    "Frequency_du_remote": await get_val("$.details.remotePolicy.frequency", offer),
                                    "Années_experiences_demandées": await get_val("$.details.requiredExperience", offer),
                                    "Salaire_currency": await get_val("$.details.salary.currency", offer),
                                    "Salaire_max": await get_val("$.details.salary.max", offer),
                                    "Salaire_min": await get_val("$.details.salary.min", offer),
                                    "recurrence": await get_val("$.details.salary.recurrence", offer),
                                    "Type_alegoria": await get_val("$.profession.algoliaKeyword", offer),
                                    "Display_name_anglais": await get_val("$.profession.langContent.en.displayName", offer),
                                    "Display_name_français": await get_val("$.profession.langContent.fr.displayName", offer),
                                    "skills_list": await get_val("$.skillsList", offer),
                                    "ranking": await get_val("$.ranking", offer),
                                    "nombre_personne_ayant_postuler": await get_val("$.analytics.applications", offer),
                                    "nombre_de_personne_ayant_cliquer_sur_le_btn": await get_val("$.analytics.applyBtnClicks", offer),
                                    "candidature_reçu_par_le_systeme_ATS": await get_val("$.analytics.atsApplications", offer),
                                    "clique_trough_rate": await get_val("$.analytics.ctr",offer),
                                    "nombre_totale_de_personnage_ayant_postuler_donc_application_ats": await get_val("$.analytics.totalApplications", offer),
                                    "nbr_personne_ayant_postuler_pour_le_distantiel": await get_val("$.analytics.remoteApplications", offer),
                                    "nombre_de_visite_total": await get_val("$..visitsCount", offer)
                                }
                                all_data.append({"Entreprise": dico_entreprise, "Posts": dico_posts})   
                            print(f"{i}")
                        else:
                            print(f"{i} : {new_response.status}")
                with open("data.json", "wt") as f:
                    json.dump(new_json, f, indent=4, ensure_ascii=False)
                print(f"PITIÉ FONCTIONNE")
            else:
                print(f"Erreur : {response.status}")

def start():
    try:
        path = "data.json"
        m_timestamp = os.path.getmtime(path)
        m_datestamp = datetime.datetime.fromtimestamp(m_timestamp).date()

        current_time = datetime.datetime.now().date()
        m_datestamp += datetime.timedelta(days=2)
        print(f'Modified Date/Time:{m_datestamp}, {current_time}')
        if m_datestamp <= current_time:
            asyncio.run(RequestAll())
            print("Téléchargement des données...")
        else:
            print("Fichier trop récent prochaine vérification dans 12 heures.")
    except:
        print("Fichier non trouvé.")

asyncio.run(RequestAll())

schedule.every().day.at("12:00").do(start)
schedule.every().day.at("00:00").do(start)

while True:
    schedule.run_pending()