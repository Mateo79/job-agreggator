import pickle
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# ---------------- LOAD MODEL ----------------
with open("Recommendation.pkl", "rb") as f:
    model = pickle.load(f)

vectorizer = model["vectorizer"]
user_vectors = model["user_vectors"]
job_vectors = model["job_vectors"]
users_df = model["users_df"]
jobs_df = model["jobs_df"]

jobs_df["salary_min"] = (
    jobs_df["salary_min"]
    .replace("", 0)
    .astype(float)
)

def recommend_jobs(user_id, top_n=10):

    user_row = users_df[users_df["id"] == user_id]

    if user_row.empty:
        return []

    user_index = user_row.index[0]

    similarities = cosine_similarity(
        user_vectors[user_index],
        job_vectors
    ).flatten()

    temp = jobs_df.copy()
    temp["score"] = similarities

    min_salary = user_row.iloc[0]["min_salary"] or 0

    filtered = temp[temp["salary_min"] >= min_salary]

    result = filtered.sort_values(
        by="score",
        ascending=False
    )

    return result[["id", "title", "score"]].head(top_n)

if __name__ == "__main__":
    print(recommend_jobs(1))