/*
Création de la base de données jobdb. On ne le fait que si elle n'existe pas déjà pour éviter les doublons, les problèmes de db etc...
*/

CREATE DATABASE IF NOT EXISTS jobdb;
<<<<<<< HEAD

/*
Quand la base de données est créée, on entre à l'intérieur pour écrire des informations dedans.
*/

=======
>>>>>>> ee79f124239f28968c53e02811585d108b5e79ed
USE jobdb;

/*
On crée plusieurs tables pour pouvoir stocker toutes les informations dont nous aurons besoin.

Premièrement, il y a la table "users", elle sert à stocker toutes les informations relatives aux utilisateurs.
*/

CREATE TABLE users (
    id          INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
    name        VARCHAR(100) NOT NULL,
    surname     VARCHAR(100) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    password    VARCHAR(255) NOT NULL,
    age         INT,
    roles       VARCHAR(255) NOT NULL,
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

/*
Ensuite, il y a la table "entreprises". Elle permet de stocker les informations des différentes entreprises qui proposent des candidatures.
*/
 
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
 
/*
On continue avec la table "offres". Elle permet de stocker les informations des différentes offres proposées.
*/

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

/*
Puis la table "user_settings". Elle permet de stocker les informations des utilisateurs, spécialisé sur les éléments aux paramètres.
*/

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

/*
Et enfin, la table user_interactions. Elle se concentre sur les informations des offres relatifs aux utilisateurs comme le nombre de candidature etc...
*/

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