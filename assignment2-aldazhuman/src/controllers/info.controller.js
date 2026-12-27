function getInfo(req, res) {
  res.json({
    data: {
      fullName: 'Ansar Aldazhuman',
      group: 'SE2534',
      variant: 6,
      resource: 'courses',
      endpoints: [
        'GET /',
        'GET /api/courses',
        'GET /api/courses?level=<beginner|intermediate|advanced>',
        'GET /api/courses/:id',
        'POST /api/courses',
        'PUT /api/courses/:id',
        'PATCH /api/courses/:id',
        'DELETE /api/courses/:id',
      ],
    },
  });
}

module.exports = { getInfo };
