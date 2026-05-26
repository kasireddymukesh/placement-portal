import db from "../database/db.js";
import jwt from "jsonwebtoken";



export const register = (req, res) => {

    const { name, email, password } = req.body;

    const sql =
    "INSERT INTO students(name,email,password) VALUES(?,?,?)";

    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json("Student Registered Successfully");
        }
    );
};



export const login = (req, res) => {

    const { email, password } = req.body;

    const sql =
    "SELECT * FROM students WHERE email=?";

    db.query(sql, [email], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        // USER NOT FOUND
        if(result.length === 0){

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        const user = result[0];

        // PASSWORD CHECK
        if(password !== user.password){

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        // JWT TOKEN
        const token = jwt.sign(
            { id: user.id },
            "secretkey",
            { expiresIn: "1d" }
        );

        // SUCCESS
        res.json({
    message: "Login Successful",
    token,
    user: {
        id: user.id,
        name: user.name,
        email: user.email
    }
});

    });

};

export const getStudent = (req, res) => {

    const { id } = req.params;

    const sql =
    "SELECT id,name,email FROM students WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(result[0]);

    });

};