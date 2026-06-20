import api from './api';

export async function getAll() {
    const response = await api.get('/cars');
    return response.data;
}

export async function create(data) {
    const response = await api.post('/cars', data);
    return response.data;
}

export async function update(id, data) {
    const response = await api.put(`/cars/${id}`, data);
    return response.data;
}

export async function remove(id) {
    await api.delete(`/cars/${id}`);
}