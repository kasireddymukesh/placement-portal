import db from "../database/db.js";

export const getJobs = (req, res) => {
    const sql = `
        SELECT jobs.*, companies.name AS company_name
        FROM jobs
        JOIN companies ON jobs.company_id = companies.id
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

export const createJob = (req, res) => {

    const { title, description, package: packageOffered, location } = req.body;

    const sql = `
        INSERT INTO jobs(title, description, package, location)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [title, description, packageOffered, location], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json("Job Created Successfully");
    });
};