// CommonJS pour que Jest le charge sans souci
const mk = () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn()
});

// L'objet mock principal
const axios = mk();

// axios.create() doit renvoyer une "instance" avec les mêmes méthodes
axios.create = mk;

// Compat ESModule: import axios from 'axios'
axios.default = axios;

module.exports = axios;
