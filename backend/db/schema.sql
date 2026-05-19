CREATE DATABASE IF NOT EXISTS jobdb;
USE jobdb;

CREATE TABLE users (
    id          INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    name        VARCHAR(100) NOT NULL,
    surname     VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    password    VARCHAR(255) NOT NULL,
    age         INT,
    roles ENUM('user', 'company', 'admin') NOT NULL DEFAULT 'user'
    sexe        VARCHAR(255),
    degrees     VARCHAR(255),
    experience  VARCHAR(255),
    ageVerify   BOOLEAN,
    premium     BOOLEAN,
    levelVerify FLOAT,
    country     VARCHAR(255),
    latitude    TEXT,
    longitude   TEXT,
    english_name TEXT
);

CREATE TABLE entreprises (
    id             INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    company_id_API VARCHAR(255),
    name           VARCHAR(255) UNIQUE,
    seo_alias      TEXT,
    company_type   TEXT,
    sectors        TEXT,
    location       TEXT,
    latitude       TEXT,
    longitude      TEXT
);

CREATE TABLE offres (
    id                    INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    company_id            INT,
    user_id               INT,
    title                 TEXT,
    Type_de_contract      TEXT,
    description           TEXT,
    created_at            DATE,
    published_at          DATE,
    updated_at            DATE,
    country               VARCHAR(255),
    remote_days           TEXT,
    remote_frequency      TEXT,
    experience            TEXT,
    salary_min            TEXT,
    salary_max            TEXT,
    salary_currency       TEXT,
    recurrence            VARCHAR(255),
    type_alegoria         VARCHAR(255),
    english_name          VARCHAR(255),
    french_name           VARCHAR(255),
    skills                TEXT,
    ranking               TEXT,
    nbr_postulation       TEXT,
    nbr_person_click      TEXT,
    nbr_candidature       TEXT,
    click_through_rate    TEXT,
    nbr_person_postulation TEXT,
    nbr_person_distanciel TEXT,
    nbr_visite            TEXT,
    FOREIGN KEY (company_id) REFERENCES entreprises(id),
    FOREIGN KEY (user_id)    REFERENCES users(id)
);

CREATE TABLE user_settings (
    id         INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    user_id    INT NOT NULL UNIQUE,
    bio        TEXT,
    min_salary INT DEFAULT 0,
    locations  TEXT,
    skills     TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE user_interactions (
    id          INT PRIMARY KEY AUTO_INCREMENT,
    user_id     INT,
    offre_id    INT,
    clicked     BOOLEAN DEFAULT FALSE,
    applied     BOOLEAN DEFAULT FALSE,
    bookmarked  BOOLEAN DEFAULT FALSE,
    apply_count INT NOT NULL DEFAULT 0,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_user_offre UNIQUE (user_id, offre_id)
);