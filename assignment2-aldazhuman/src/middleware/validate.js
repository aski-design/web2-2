const HttpError = require('../utils/HttpError');

function validate(validator, { partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      throw new HttpError(400, 'Request body must be a JSON object');
    }

    const { errors, values } = validator(body, { partial });
    if (errors.length > 0) {
      throw new HttpError(400, 'Validation failed', { details: errors });
    }

    req.body = values;
    next();
  };
}

module.exports = validate;
