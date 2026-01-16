import * as actionTypes from '../constants/actionTypes';

const initialState = {
  data: [],
  allData: [], // Store all data for pagination
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 0
  }
};

const dataReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.FETCH_DATA_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
      
    case actionTypes.FETCH_DATA_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload.data,
        allData: action.payload.allData || action.payload.data,
        pagination: {
          page: action.payload.page,
          limit: action.payload.limit,
          total: action.payload.total,
          totalPages: action.payload.totalPages
        }
      };
      
    case actionTypes.FETCH_DATA_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        data: [],
        allData: []
      };
      
    case actionTypes.ADD_DATA_ROW:
      const newData = [...state.allData, action.payload];
      const totalAfterAdd = newData.length;
      const totalPagesAfterAdd = Math.ceil(totalAfterAdd / state.pagination.limit);
      
      // Recalculate paginated data
      const startIndex = (state.pagination.page - 1) * state.pagination.limit;
      const endIndex = startIndex + state.pagination.limit;
      const paginatedData = newData.slice(startIndex, endIndex);
      
      return {
        ...state,
        data: paginatedData,
        allData: newData,
        pagination: {
          ...state.pagination,
          total: totalAfterAdd,
          totalPages: totalPagesAfterAdd
        }
      };
      
    case actionTypes.DELETE_DATA_ROW:
      const filteredData = state.allData.filter(item => item.id !== action.payload);
      const totalAfterDelete = filteredData.length;
      const totalPagesAfterDelete = Math.ceil(totalAfterDelete / state.pagination.limit);
      
      // Adjust page if needed
      let currentPage = state.pagination.page;
      if (currentPage > totalPagesAfterDelete && totalPagesAfterDelete > 0) {
        currentPage = totalPagesAfterDelete;
      }
      
      const newStartIndex = (currentPage - 1) * state.pagination.limit;
      const newEndIndex = newStartIndex + state.pagination.limit;
      const newPaginatedData = filteredData.slice(newStartIndex, newEndIndex);
      
      return {
        ...state,
        data: newPaginatedData,
        allData: filteredData,
        pagination: {
          ...state.pagination,
          page: currentPage,
          total: totalAfterDelete,
          totalPages: totalPagesAfterDelete
        }
      };
      
    case actionTypes.UPDATE_DATA_ROW:
      const updatedAllData = state.allData.map(item =>
        item.id === action.payload.id
          ? { ...item, ...action.payload.updatedData, updatedAt: new Date().toISOString() }
          : item
      );
      
      const updatedData = state.data.map(item =>
        item.id === action.payload.id
          ? { ...item, ...action.payload.updatedData, updatedAt: new Date().toISOString() }
          : item
      );
      
      return {
        ...state,
        data: updatedData,
        allData: updatedAllData
      };
      
    case actionTypes.SET_PAGINATION:
      const { page, limit } = action.payload;
      const startIdx = (page - 1) * limit;
      const endIdx = startIdx + limit;
      const paginated = state.allData.slice(startIdx, endIdx);
      
      return {
        ...state,
        data: paginated,
        pagination: {
          page,
          limit,
          total: state.allData.length,
          totalPages: Math.ceil(state.allData.length / limit)
        }
      };
      
    default:
      return state;
  }
};

export default dataReducer;