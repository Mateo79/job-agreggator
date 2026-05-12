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
import aiomysql


load_dotenv()
API_KEY = os.getenv('API_KEY')
DB_CONFIG = {
    'host': os.getenv('DB_HOST'),
    'user': os.getenv('DB_USER'),
    'password': os.getenv('DB_PASSWORD'),
    'db': os.getenv('DB_NAME')
}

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
                for i in range(pages + 1):
                    new_url = f"https://epi-api.welovedevs.com/v1?page={i}&size=100"
                    await asyncio.sleep(1)
                    async with session.get(url=new_url) as new_response:
                        if new_response.status == 200:
                            new_json = await new_response.json()
                            offers = new_json.get("values", [])                    
                            for offer in offers:
                                companyId = await get_val("$.companyId", offer)
                                Nom_de_la_compagnie = await get_val("$.smallCompany.companyName", offer)
                                seoAlias = await get_val("$.smallCompany.seoAlias", offer)
                                type_de_entreprise = await get_val("$.smallCompany.companyTypeExplicit", offer)
                                secteur_de_entreprise = await get_val("$.smallCompany.sectors", offer)
                                Ville = await get_val("$.formattedPlaces", offer)
                                laittude = await get_val("$.lat", offer)
                                longitude = await get_val("$.lng", offer)
                                dico_entreprise = {
                                    "ID_entreprise": companyId,
                                    "Nom_de_la_compagnie": Nom_de_la_compagnie,
                                    "seoAlias": seoAlias,
                                    "type_de_entreprise": type_de_entreprise,
                                    "secteur_de_entreprise": secteur_de_entreprise,
                                    "Ville": Ville,
                                    "latitude": laittude,
                                    "longitude": longitude
                                }
                                creation = offer.get("createdAt")
                                creation2 = datetime.date.fromtimestamp(creation / 1000000.0).isoformat() if creation else None
                                Update = offer.get("lastUpdate")
                                Update2 = datetime.date.fromtimestamp(Update / 1000000.0).isoformat() if Update else None
                                publishDate = offer.get("publishDate")
                                publishDate2 = datetime.date.fromtimestamp(publishDate / 1000000.0).isoformat() if publishDate else None
                                ID_entreprise = await get_val("$.companyId", offer)
                                Titre = await get_val("$.title", offer)
                                Description = await get_val("$.descriptionPreview", offer)
                                Pays_du_poste = await get_val("$.details.locale", offer)
                                Remote_policy = await get_val("$.details.remotePolicy.daysPerWeek", offer)
                                Frequency_du_remote = await get_val("$.details.remotePolicy.frequency", offer)
                                Années_experiences_demandées = await get_val("$.details.requiredExperience", offer)
                                Salaire_currency = await get_val("$.details.salary.currency", offer)
                                Salaire_max = await get_val("$.details.salary.max", offer)
                                Salaire_min = await get_val("$.details.salary.min", offer)
                                contractTypes = await get_val("$.contractTypes", offer)
                                recurrence = await get_val("$.details.salary.recurrence", offer)
                                Type_alegoria = await get_val("$.profession.algoliaKeyword", offer)
                                Display_name_anglais = await get_val("$.profession.langContent.en.displayName", offer)
                                Display_name_français = await get_val("$.profession.langContent.fr.displayName", offer)
                                skills_list = await get_val("$.skillsList", offer)
                                ranking = await get_val("$.ranking", offer)
                                nombre_personne_ayant_postuler = await get_val("$.analytics.applications", offer)
                                nombre_de_personne_ayant_cliquer_sur_le_btn = await get_val("$.analytics.applyBtnClicks", offer)
                                candidature_reçu_par_le_systeme_ATS = await get_val("$.analytics.atsApplications", offer)
                                clique_trough_rate = await get_val("$.analytics.ctr",offer)
                                nombre_totale_de_personnage_ayant_postuler_donc_application_ats = await get_val("$.analytics.totalApplications", offer)
                                nbr_personne_ayant_postuler_pour_le_distantiel = await get_val("$.analytics.remoteApplications", offer)
                                nombre_de_visite_total = await get_val("$..visitsCount", offer)
                                dico_offer = {
                                    "ID_entreprise": ID_entreprise,
                                    "Titre": Titre,
                                    "Type_de_contract" : contractTypes,
                                    "Description": Description,
                                    "Date_creation": creation2,
                                    "Date_de_publication": publishDate2,
                                    "date_mise_a_jour" : Update2,
                                    "Pays_du_poste": Pays_du_poste,
                                    "Remote_policy": Remote_policy,
                                    "Frequency_du_remote": Frequency_du_remote,
                                    "Années_experiences_demandées": Années_experiences_demandées ,
                                    "Salaire_currency": Salaire_currency,
                                    "Salaire_max": Salaire_max,
                                    "Salaire_min": Salaire_min,
                                    "recurrence": recurrence,
                                    "Type_alegoria": Type_alegoria,
                                    "Display_name_anglais": Display_name_anglais,
                                    "Display_name_français": Display_name_français,
                                    "skills_list": skills_list,
                                    "ranking": ranking,
                                    "nombre_personne_ayant_postuler": nombre_personne_ayant_postuler,
                                    "nombre_de_personne_ayant_cliquer_sur_le_btn": nombre_de_personne_ayant_cliquer_sur_le_btn,
                                    "candidature_reçu_par_le_systeme_ATS": candidature_reçu_par_le_systeme_ATS,
                                    "clique_trough_rate": clique_trough_rate,
                                    "nombre_totale_de_personnage_ayant_postuler_donc_application_ats": nombre_totale_de_personnage_ayant_postuler_donc_application_ats,
                                    "nbr_personne_ayant_postuler_pour_le_distantiel": nbr_personne_ayant_postuler_pour_le_distantiel,
                                    "nombre_de_visite_total": nombre_de_visite_total
                                }
                                all_data.append({"Entreprise": dico_entreprise, "Offers": dico_offer})   
                            print(f"{i}")
                        else:
                            print(f"{i} : {new_response.status}")
                with open("data.json", "wt") as f:
                    json.dump(all_data, f, indent=4, ensure_ascii=False)
                await save_to_db(all_data)
                print(f"PITIÉ FONCTIONNE")
            else:
                print(f"Erreur : {response.status}")

async def save_to_db(all_data):
    connection = await aiomysql.connect(**DB_CONFIG)

    async with connection.cursor() as cur:

        for item in all_data:

            entreprise = item["Entreprise"]
            post = item["Offers"]

            await cur.execute("""SELECT id FROM entreprises WHERE name = %s""", (entreprise["Nom_de_la_compagnie"],))

            existing_company = await cur.fetchone()

            if existing_company:
                internal_company_id = existing_company[0]

            else:
                await cur.execute("""
                    INSERT INTO entreprises (company_id_API,name,seo_alias,company_type,sectors,location,latitude,longitude)
                    VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
                """, (
                    entreprise["ID_entreprise"],entreprise["Nom_de_la_compagnie"],entreprise["seoAlias"], entreprise["type_de_entreprise"],json.dumps(entreprise["secteur_de_entreprise"]),
                    json.dumps(entreprise["Ville"]),entreprise["latitude"],entreprise["longitude"]
                    )
                )

                internal_company_id = cur.lastrowid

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
                    ranking,
                    nbr_postulation,
                    nbr_person_click,
                    nbr_candidature,
                    click_through_rate,
                    nbr_person_postulation,
                    nbr_person_distanciel,
                    nbr_visite
                )
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)""", (
                internal_company_id, post["Titre"], post["Description"],json.dumps(post["Type_de_contract"]), post["Date_creation"], post["Date_de_publication"], post["date_mise_a_jour"], post["Pays_du_poste"],
                post["Remote_policy"], post["Frequency_du_remote"], post["Années_experiences_demandées"], post["Salaire_min"],post["Salaire_max"],post["Salaire_currency"],
                post["recurrence"],post["Type_alegoria"],post["Display_name_anglais"],post["Display_name_français"], json.dumps(post["skills_list"]),post["ranking"],
                post["nombre_personne_ayant_postuler"], post["nombre_de_personne_ayant_cliquer_sur_le_btn"], post["candidature_reçu_par_le_systeme_ATS"], post["clique_trough_rate"],
                post["nombre_totale_de_personnage_ayant_postuler_donc_application_ats"], post["nbr_personne_ayant_postuler_pour_le_distantiel"], post["nombre_de_visite_total"]
                )
            )

        await connection.commit()

    connection.close()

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