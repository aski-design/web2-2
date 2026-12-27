const express = require('express');
const controller = require('../controllers/courses.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { validateCourse } = require('../models/courses.model');

const router = express.Router({ caseSensitive: true });

router
  .route('/')
  .get(controller.listCourses)
  .post(validate(validateCourse), controller.createCourse)
  .all(methodNotAllowed('GET', 'POST'));

router
  .route('/:id')
  .get(controller.getCourse)
  .put(validate(validateCourse), controller.replaceCourse)
  .patch(validate(validateCourse, { partial: true }), controller.patchCourse)
  .delete(controller.deleteCourse)
  .all(methodNotAllowed('GET', 'PUT', 'PATCH', 'DELETE'));

module.exports = router;
