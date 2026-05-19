from flask import Flask, jsonify
from flask_cors import CORS
import pickle
from sklearn.metrics.pairwise import cosine_similarity

# ---------------- APP ----------------

app = Flask(__name__)
CORS(app)

# ---------------- LOAD MODEL ----------------

with open("Recommendation.pkl", "rb") as f:
    model = pickle.load(f)

user_vectors = model["user_vectors"]
job_vectors = model["job_vectors"]
users_df = model["users_df"]
jobs_df = model["jobs_df"]

# ---------------- CLEAN SALARIES ----------------

jobs_df["salary_min"] = (
    jobs_df["salary_min"]
    .fillna(0)
    .astype(float)
)

# ---------------- RECOMMENDATION FUNCTION ----------------

def recommend_jobs(user_id):

    user_row = users_df[
        users_df["id"] == user_id
    ]

    if user_row.empty:
        return []

    user_index = user_row.index[0]

    similarities = cosine_similarity(
        user_vectors[user_index],
        job_vectors
    ).flatten()

    temp = jobs_df.copy()

    temp["score"] = similarities

    try:
        min_salary = float(
            user_row.iloc[0]["min_salary"]
        )
    except:
        min_salary = 0

    filtered = temp[
        temp["salary_min"] >= min_salary
    ]

    result = filtered.sort_values(
        by="score",
        ascending=False
    )
    return result[[
        "id",
        "title",
        "description",
        "company_name",
        "company_location",
        "Type_de_contract",
        "salary_min",
        "country",
    ]].to_dict(orient="records")

# ---------------- API ROUTE ----------------

@app.route("/recommendations/<int:user_id>")
def recommendations(user_id):

    data = recommend_jobs(user_id)

    return jsonify(data)

# ---------------- RUN SERVER ----------------

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001,
        debug=True
    )