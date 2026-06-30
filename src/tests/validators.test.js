// ============================================================
// validators.test.js — בדיקות לפונקציית בדיקת ה-URL
// ============================================================

const { isValidHttpUrl } = require('../validation/validators');

test('מקבל URL תקין עם https', () => {
  expect(isValidHttpUrl('https://example.com/video.mp4')).toBe(true);
});

test('מקבל URL תקין עם http', () => {
  expect(isValidHttpUrl('http://example.com')).toBe(true);
});

test('דוחה מחרוזת שאינה URL', () => {
  expect(isValidHttpUrl('not-a-url')).toBe(false);
});

test('דוחה פרוטוקול לא נתמך (ftp)', () => {
  expect(isValidHttpUrl('ftp://example.com')).toBe(false);
});