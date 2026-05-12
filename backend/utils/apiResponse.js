/**
 * Standardised API response helpers.
 * Keep all responses consistent across the app.
 */

const success = (res, data = {}, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, ...data });
};

const error = (res, message = 'Something went wrong', statusCode = 500) => {
  return res.status(statusCode).json({ success: false, message });
};

const notFound = (res, resource = 'Resource') => {
  return res.status(404).json({ success: false, message: `${resource} not found` });
};

const unauthorized = (res, message = 'Not authorized') => {
  return res.status(401).json({ success: false, message });
};

const badRequest = (res, message = 'Bad request') => {
  return res.status(400).json({ success: false, message });
};

module.exports = { success, error, notFound, unauthorized, badRequest };
