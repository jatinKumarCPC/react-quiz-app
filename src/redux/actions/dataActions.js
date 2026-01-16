import * as actionTypes from '../constants/actionTypes';
import { fetchData } from '../../services/api';

// Action Creators
export const fetchDataRequest = () => ({
  type: actionTypes.FETCH_DATA_REQUEST
});

export const fetchDataSuccess = (data, page, limit, total) => ({
  type: actionTypes.FETCH_DATA_SUCCESS,
  payload: { data, page, limit, total }
});

export const fetchDataFailure = (error) => ({
  type: actionTypes.FETCH_DATA_FAILURE,
  payload: error
});

export const addDataRow = (rowData) => ({
  type: actionTypes.ADD_DATA_ROW,
  payload: rowData
});

export const deleteDataRow = (id) => ({
  type: actionTypes.DELETE_DATA_ROW,
  payload: id
});

export const updateDataRow = (id, updatedData) => ({
  type: actionTypes.UPDATE_DATA_ROW,
  payload: { id, updatedData }
});

export const setPagination = (page, limit) => ({
  type: actionTypes.SET_PAGINATION,
  payload: { page, limit }
});

// Thunk Actions
export const loadData = (page = 1, limit = 5) => async (dispatch) => {
  dispatch(fetchDataRequest());
  
  try {
    const data = await fetchData();
    
    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = data.slice(startIndex, endIndex);
    
    dispatch(fetchDataSuccess(paginatedData, page, limit, data.length));
    
    return { success: true };
  } catch (error) {
    const errorMessage = error.message || 'Failed to fetch data';
    dispatch(fetchDataFailure(errorMessage));
    return { success: false, error: errorMessage };
  }
};

export const addNewDataRow = (rowData) => (dispatch) => {
  const newRow = {
    id: Date.now(), // Generate unique ID
    ...rowData,
    createdAt: new Date().toISOString()
  };
  
  dispatch(addDataRow(newRow));
  
  return { success: true, data: newRow };
};

export const deleteDataRowById = (id) => (dispatch) => {
  dispatch(deleteDataRow(id));
  
  return { success: true };
};

export const updateDataRowById = (id, updatedData) => (dispatch) => {
  dispatch(updateDataRow(id, updatedData));
  
  return { success: true };
};