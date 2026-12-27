const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'courses.json');
const LEVELS = ['beginner', 'intermediate', 'advanced'];


function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

const rules = {
  title: (value) =>
    isNonEmptyString(value) ? null : 'title must be a non-empty string',
  instructor: (value) =>
    isNonEmptyString(value) ? null : 'instructor must be a non-empty string',
  level: (value) =>
    LEVELS.includes(value) ? null : `level must be one of: ${LEVELS.join(', ')}`,
  credits: (value) =>
    Number.isInteger(value) && value >= 1 && value <= 10
      ? null
      : 'credits must be an integer from 1 to 10',
};

function validateCourse(body, { partial = false } = {}) {
  const errors = [];
  const values = {};

  for (const field of Object.keys(rules)) {
    if (!Object.hasOwn(body, field)) {
      if (!partial) errors.push(`${field} is required`);
      continue;
    }
    const error = rules[field](body[field]);
    if (error) {
      errors.push(error);
    } else {
      values[field] =
        typeof body[field] === 'string' ? body[field].trim() : body[field];
    }
  }

  return { errors, values };
}


async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf-8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeAll(courses) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(courses, null, 2) + '\n', 'utf-8');
}

let queue = Promise.resolve();

function modify(mutator) {
  const run = queue.then(async () => {
    const courses = await readAll();
    const result = mutator(courses);
    await writeAll(courses);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

async function findAll({ level } = {}) {
  const courses = await readAll();
  if (level === undefined) return courses;

  const wanted = String(level).toLowerCase();
  return courses.filter((course) => course.level === wanted);
}

async function findById(id) {
  const courses = await readAll();
  return courses.find((course) => course.id === id);
}

function create(values) {
  const now = new Date().toISOString();
  const course = {
    id: crypto.randomUUID(),
    ...values,
    createdAt: now,
    updatedAt: now,
  };

  return modify((courses) => {
    courses.push(course);
    return course;
  });
}

function update(id, buildFields) {
  return modify((courses) => {
    const index = courses.findIndex((course) => course.id === id);
    if (index === -1) return null;

    const old = courses[index];
    courses[index] = {
      id: old.id,
      ...buildFields(old),
      createdAt: old.createdAt,
      updatedAt: new Date().toISOString(),
    };
    return courses[index];
  });
}

const replace = (id, values) => update(id, () => values);

const patch = (id, values) =>
  update(id, ({ id: oldId, createdAt, updatedAt, ...fields }) => ({
    ...fields,
    ...values,
  }));

function remove(id) {
  return modify((courses) => {
    const index = courses.findIndex((course) => course.id === id);
    if (index === -1) return false;

    courses.splice(index, 1);
    return true;
  });
}

module.exports = {
  validateCourse,
  findAll,
  findById,
  create,
  replace,
  patch,
  remove,
};
