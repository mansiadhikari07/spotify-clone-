const User = require("../models/User");
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

// =======================
// Gmail Transporter
// =======================

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,
  },
});

// =======================
// Send OTP
// =======================

exports.sendOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,

      message: "Email is required",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const expiry = new Date(Date.now() + 5 * 60 * 1000);

  try {
    User.findByEmail(email, async (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,

          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          success: false,

          message: "Email not registered",
        });
      }

      const sql = `

          UPDATE userEmail

          SET otp=?, otp_expiry=?

          WHERE email=?

        `;

      db.query(
        sql,

        [otp, expiry, email],

        async (err) => {
          if (err) {
            return res.status(500).json({
              success: false,

              message: err.message,
            });
          }

          try {
            console.log("EMAIL USER:", process.env.EMAIL_USER);

            console.log("GENERATED OTP:", otp);

            await transporter.sendMail({
              from: process.env.EMAIL_USER,

              to: email,

              subject: "Spotify OTP Verification",

              text: `Your Spotify OTP is ${otp}. Valid for 5 minutes.`,
            });

            console.log("OTP Email Sent Successfully");

            res.json({
              success: true,

              message: "OTP sent successfully",
            });
          } catch (mailError) {
            console.log("MAIL ERROR:", mailError);

            res.status(500).json({
              success: false,

              message: "Email sending failed",
            });
          }
        },
      );
    });
  } catch (error) {
    console.log("OTP ERROR:", error);

    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

// =======================
// Signup
// =======================

exports.signup = async (req, res) => {
  try {
    const {
      username,

      email,

      password,

      birth_year,

      birth_month,

      birth_day,

      gender,

      marketing,

      share_data,
    } = req.body;

    if (
      !username ||
      !email ||
      !password ||
      !birth_year ||
      !birth_month ||
      !birth_day ||
      !gender
    ) {
      return res.status(400).json({
        success: false,

        message: "All fields are required",
      });
    }

    User.findByEmail(
      email,

      async (err, result) => {
        if (err) {
          return res.status(500).json({
            success: false,

            message: err.message,
          });
        }

        if (result.length > 0) {
          return res.status(409).json({
            success: false,

            message: "Email already registered",
          });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        User.create(
          {
            username,

            email,

            password: hashPassword,

            birth_year,

            birth_month,

            birth_day,

            gender,

            marketing,

            share_data,
          },

          (err, result) => {
            if (err) {
              return res.status(500).json({
                success: false,

                message: err.message,
              });
            }

            res.status(201).json({
              success: true,

              message: "User Registered Successfully",

              userId: result.insertId,
            });
          },
        );
      },
    );
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

// =======================
// Check Email
// =======================

exports.checkEmail = (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,

      message: "Email is required",
    });
  }

  User.findByEmail(
    email,

    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,

          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          success: false,

          message: "Email isn't linked to a Spotify account",
        });
      }

      res.json({
        success: true,

        message: "Email found",

        user: result[0],
      });
    },
  );
};

// =======================
// Login
// =======================

exports.login = (req, res) => {
  const {
    email,

    password,
  } = req.body;

  User.findByEmail(
    email,

    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,

          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          success: false,

          message: "Email isn't linked to a Spotify account",
        });
      }

      bcrypt.compare(
        password,

        result[0].password,

        (err, isMatch) => {
          if (err) {
            return res.status(500).json({
              success: false,

              message: err.message,
            });
          }

          if (!isMatch) {
            return res.status(401).json({
              success: false,

              message: "Wrong Password",
            });
          }

          const token = jwt.sign(
            {
              user_id: result[0].user_id,

              email: result[0].email,
            },

            process.env.JWT_SECRET,

            {
              expiresIn: "7d",
            },
          );

          res.json({
            success: true,

            message: "Login Successful",

            token: token,

            user: result[0],
          });
        },
      );
    },
  );
};

// =======================
// Verify OTP
// =======================

exports.verifyOtp = (req, res) => {
  const {
    email,

    otp,
  } = req.body;

  if (!email || !otp) {
    return res.status(400).json({
      success: false,

      message: "Email and OTP are required",
    });
  }

  const sql = `

SELECT * FROM userEmail

WHERE email=?

AND otp=?

`;

  db.query(
    sql,

    [email, otp],

    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,

          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(400).json({
          success: false,

          message: "Invalid OTP",
        });
      }

      const expiry = new Date(result[0].otp_expiry);

      const now = new Date();

      if (now > expiry) {
        return res.status(400).json({
          success: false,

          message: "OTP Expired",
        });
      }

      const token = jwt.sign(
        {
          user_id: result[0].user_id,

          email: result[0].email,
        },

        process.env.JWT_SECRET,

        {
          expiresIn: "7d",
        },
      );

      // OTP remove kar do after verify

      const updateSql = `

UPDATE userEmail

SET otp=NULL,

otp_expiry=NULL

WHERE email=?

`;

      db.query(
        updateSql,

        [email],

        () => {},
      );

      res.json({
        success: true,

        message: "OTP Verified Successfully",

        token: token,

        user: result[0],
      });
    },
  );
};

// =======================
// Send WhatsApp Demo OTP
// =======================

exports.sendWhatsappOtp = (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({
      success: false,

      message: "Phone number is required",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  console.log(
    "WhatsApp OTP for",

    phone,

    "=",

    otp,
  );

  res.json({
    success: true,

    message: "OTP sent on WhatsApp (Demo)",

    otp: otp,
  });
};
