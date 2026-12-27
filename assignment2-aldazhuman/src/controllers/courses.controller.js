const Course = require('../models/courses.model');
const HttpError = require('../utils/HttpError');

function assertFound(result) {
  if (!result) throw new HttpError(404, 'Course not found');
}

async function listCourses(req, res) {
  const { level } = req.query;
  const courses = await Course.findAll({ level });
  res.json({ count: courses.length, data: courses });
}

async function getCourse(req, res) {
  const course = await Course.findById(req.params.id);
  assertFound(course);
  res.json({ data: course });
}

async function createCourse(req, res) {
  const course = await Course.create(req.body);
  res
    .status(201)
    .set('Location', `${req.baseUrl}/${course.id}`)
    .json({ data: course });
}

async function replaceCourse(req, res) {
  const course = await Course.replace(req.params.id, req.body);
  assertFound(course);
  res.json({ data: course });
}

async function patchCourse(req, res) {
  const course = await Course.patch(req.params.id, req.body);
  assertFound(course);
  res.json({ data: course });
}

async function deleteCourse(req, res) {
  const deleted = await Course.remove(req.params.id);
  assertFound(deleted);
  res.status(204).end();
}

module.exports = {
  listCourses,
  getCourse,
  createCourse,
  replaceCourse,
  patchCourse,
  deleteCourse,
};
