// ============================================================
// server.js — נקודת הכניסה: מרים את השרת ומאזין על הפורט
// ============================================================

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});