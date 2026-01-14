const auth = require('../auth');

const mockRes = () => {
  const res = {};
  res.statusCode = 200;
  res.status = (c) => {
    res.statusCode = c;
    return res;
  };
  res.json = () => res;
  return res;
};

test('rejette sans Authorization', () => {
  const req = { headers: {} };
  const res = mockRes();
  auth(req, res, () => {});
  expect(res.statusCode).toBe(401);
});
