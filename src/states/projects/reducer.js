import { ActionType } from './action.js';

function projectsReducer(
  projects = {
    data: [],
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 1,
    },
  },
  action = {}
) {
  switch (action.type) {
  case ActionType.RECEIVE_PROJECTS:
    return {
      data: action.payload.data,
      pagination: action.payload.pagination,
    };
  default:
    return projects;
  }
}

export default projectsReducer;