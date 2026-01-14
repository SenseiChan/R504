/* eslint-env jest */

import React from 'react';
import '@testing-library/jest-dom';

// ---- axios mock (CommonJS-friendly)
jest.mock('axios', () => {
  const mk = () => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn()
  });
  const axios = mk();
  axios.create = mk;
  axios.default = axios;
  return axios;
});

// ---- react-router-dom mock (léger et stable pour JSDOM)
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  const PropTypes = require('prop-types');

  const LinkLike = ({ children, ...rest }) => <a {...rest}>{children}</a>;
  LinkLike.propTypes = {
    children: PropTypes.node
  };

  const Navigate = ({ to }) => <span data-testid="navigate" data-to={typeof to === 'string' ? to : ''} />;
  Navigate.propTypes = {
    to: PropTypes.any
  };

  return {
    ...actual,
    Link: LinkLike,
    NavLink: LinkLike,
    Outlet: () => null,
    Navigate,
    useNavigate: () => () => {},
    useLocation: () => ({ pathname: '/' })
  };
});

// ---- nettoyage global entre les tests
afterEach(() => {
  jest.clearAllMocks();
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    /* ignore */
  }
});
