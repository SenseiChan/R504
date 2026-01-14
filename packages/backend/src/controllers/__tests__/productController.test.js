const productController = require('../productController');
const db = require('../../db/database');

jest.mock('../../db/database');

beforeEach(() => {
  jest.clearAllMocks();
});

test('getAllProducts returns products with additional details', (done) => {
  const dbMock = {
    all: (sql, params, cb) => cb(null, [{ id: 1, price: 10 }]),
    get: (sql, params, cb) => {
      if (sql.includes('COUNT')) cb(null, { total: 1 });
      else cb(null, { avg: 10 });
    }
  };

  db.getDb.mockReturnValue(dbMock);

  const res = {
    json: (payload) => {
      try {
        expect(payload.message).toBe('success');
        expect(Array.isArray(payload.data)).toBe(true);
        expect(payload.data[0].cheaperCount).toBe(1);
        expect(payload.data[0].avgPrice).toBe(10);
        done();
      } catch (e) {
        done(e);
      }
    }
  };

  productController.getAllProducts({}, res);
});

test('createProduct responds 201 with created product', () => {
  const dbMock = {
    run: function (sql, params, cb) {
      cb.call({ lastID: 5 }, null);
    }
  };

  db.getDb.mockReturnValue(dbMock);

  const req = { body: { name: 'p', price: 1, stock: 2 } };
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn()
  };

  productController.createProduct(req, res);

  expect(res.status).toHaveBeenCalledWith(201);
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: 5, name: 'p', price: 1, stock: 2 }));
});

test('getProduct returns the product in data', (done) => {
  const dbMock = {
    get: (sql, params, cb) => cb(null, { id: 2, name: 'q' })
  };

  db.getDb.mockReturnValue(dbMock);

  const res = {
    json: (payload) => {
      try {
        expect(payload.message).toBe('success');
        expect(payload.data.id).toBe(2);
        done();
      } catch (e) {
        done(e);
      }
    }
  };

  const req = { params: { id: 2 } };
  productController.getProduct(req, res);
});

test('updateStock responds with success when change applied', () => {
  const dbMock = {
    run: function (sql, params, cb) {
      cb.call({ changes: 1 }, null);
    }
  };

  db.getDb.mockReturnValue(dbMock);

  const req = { params: { id: 1 }, body: { stock: 10 } };
  const res = {
    json: jest.fn(),
    status: jest.fn().mockReturnThis()
  };

  productController.updateStock(req, res);

  expect(res.json).toHaveBeenCalledWith({ success: true });
});
