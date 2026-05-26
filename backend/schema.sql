CREATE DATABASE  placementportal;

USE placementportal;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    branch VARCHAR(50),
    cgpa FLOAT,
    skills TEXT
);
