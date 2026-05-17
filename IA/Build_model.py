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
    id,
    title,
    description,
    skills,
    experience,
    salary_min,
    country,
    Type_de_contract
FROM offres
"""

users_df = pd.read_sql(users_query, db)
jobs_df = pd.read_sql(jobs_query, db)

users_df = users_df.fillna("")
jobs_df = jobs_df.fillna("")

users_df["profile"] = (
    users_df["bio"] + " " +
    users_df["skills"] + " " +
    users_df["degrees"] + " " +
    users_df["experience"] + " " +
    users_df["english_name"]
)

jobs_df["job_profile"] = (
    jobs_df["title"] + " " +
    jobs_df["description"] + " " +
    jobs_df["skills"] + " " +
    jobs_df["experience"]
)

vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=5000
)

vectorizer.fit(pd.concat([users_df["profile"], jobs_df["job_profile"]]))

user_vectors = vectorizer.transform(users_df["profile"])
job_vectors = vectorizer.transform(jobs_df["job_profile"])

with open("Recommendation.pkl", "wb") as f:
    pickle.dump({
        "vectorizer": vectorizer,
        "user_vectors": user_vectors,
        "job_vectors": job_vectors,
        "users_df": users_df,
        "jobs_df": jobs_df
    }, f)

print("Model saved: recommender.pkl")