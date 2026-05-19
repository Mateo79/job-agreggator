import mysql.connector
import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="jobdb"
)

users_query = """
SELECT
    users.id,
    users.degrees,
    users.experience,
    users.english_name,
    user_settings.bio,
    user_settings.locations,
    user_settings.min_salary,
    user_settings.skills

FROM users

LEFT JOIN user_settings
ON users.id = user_settings.user_id
"""

jobs_query = """
SELECT
    offres.id,
    offres.title,
    offres.description,
    offres.skills,
    offres.experience,
    offres.salary_min,
    offres.country,
    offres.Type_de_contract,

    entreprises.name AS company_name,
    entreprises.location AS company_location

FROM offres

LEFT JOIN entreprises
ON offres.company_id = entreprises.id
"""

users_df = pd.read_sql(users_query, db)
jobs_df = pd.read_sql(jobs_query, db)
users_df = users_df.fillna("")
jobs_df = jobs_df.fillna("")

users_df["min_salary"] = pd.to_numeric(
    users_df["min_salary"],
    errors="coerce"
).fillna(0)

jobs_df["salary_min"] = pd.to_numeric(
    jobs_df["salary_min"],
    errors="coerce"
).fillna(0)

users_df["profile"] = (
    users_df["bio"].astype(str) + " " +
    users_df["skills"].astype(str) + " " +
    users_df["degrees"].astype(str) + " " +
    users_df["experience"].astype(str) + " " +
    users_df["english_name"].astype(str)
)

jobs_df["job_profile"] = (
    jobs_df["title"].astype(str) + " " +
    jobs_df["description"].astype(str) + " " +
    jobs_df["skills"].astype(str) + " " +
    jobs_df["experience"].astype(str)
)

vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=5000
)

vectorizer.fit(
    pd.concat([
        users_df["profile"],
        jobs_df["job_profile"]
    ])
)

# ---------------- VECTORIZE ----------------

user_vectors = vectorizer.transform(users_df["profile"])
job_vectors = vectorizer.transform(jobs_df["job_profile"])

# ---------------- SAVE MODEL ----------------

with open("Recommendation.pkl", "wb") as f:
    pickle.dump({
        "vectorizer": vectorizer,
        "user_vectors": user_vectors,
        "job_vectors": job_vectors,
        "users_df": users_df,
        "jobs_df": jobs_df
    }, f)

print("Recommendation model saved")