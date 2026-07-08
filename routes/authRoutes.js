import express from 'express';
import { signupUser } from '../controllers/authController.js';



const router = express.Router();
//router.post('/signup', signupUser);
router.post("/signup", (req, res) => {
  console.log("Signup route hit");
  res.json({ message: "Route working" });
});

export default router;