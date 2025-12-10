import api from '../utils/api';

/**
 * Login with username (mocked)
 * @param {string} username
 */
export const login = async (username) => {
  const res = await api.post('/auth/login', { username });
  return res.data;
};

/**
 * Get leaves for a user
 * @param {number} userId
 * @param {boolean} all
 */
export const getLeaves = async (userId, all = false) => {
  const url = all ? `/leaves?all=1` : `/leaves?userId=${userId}`;
  const res = await api.get(url);
  return res.data;
};

/**
 * Apply for a leave
 * @param {Object} payload
 */
export const applyLeave = async (payload) => {
  const res = await api.post('/leaves', payload);
  return res.data;
};

/**
 * Update leave status (admin)
 */
export const updateLeaveStatus = async (id, status) => {
  const res = await api.patch(`/leaves/${id}/status`, { status });
  return res.data;
};
