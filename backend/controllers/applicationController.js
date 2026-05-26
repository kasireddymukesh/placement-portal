import db from "../database/db.js";

// APPLY JOB
export const applyJob = (req, res) => {

    const { student_id, job_id } = req.body;

    const checkSql = `
        SELECT * FROM applications 
        WHERE student_id = ? AND job_id = ?
    `;

    db.query(checkSql, [student_id, job_id], (err, result) => {

        if (err) return res.status(500).json(err);

        if (result.length > 0) {
            return res.status(400).json({
                message: "Already applied for this job"
            });
        }

        const sql = `
            INSERT INTO applications(student_id, job_id)
            VALUES(?, ?)
        `;

        db.query(sql, [student_id, job_id], (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Applied Successfully"
            });
        });
    });
};

export const getMyApplications = (req, res) => {

    const { student_id } = req.params;

    const sql = `
        SELECT applications.id, jobs.title, jobs.package,
               companies.name AS company_name,
               applications.status
        FROM applications
        JOIN jobs ON applications.job_id = jobs.id
        JOIN companies ON jobs.company_id = companies.id
        WHERE applications.student_id = ?
    `;

    db.query(sql, [student_id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};