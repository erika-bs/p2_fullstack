import api from './api';

export async function getAll() {
    const response = await api.get('/users');
    return response.data;
}

export async function getById(id) {
    const response = await api.get(`/users/${id}`);
    return response.data;
}

export async function update(id, data) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
}

export async function remove(id) {
    await api.delete(`/users/${id}`);
}