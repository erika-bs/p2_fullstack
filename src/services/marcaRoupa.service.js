import api from './api';

export async function getAll() {
    const response = await api.get('/marcas-roupa');
    return response.data;
}

export async function create(data) {
    const response = await api.post('/marcas-roupa', data);
    return response.data;
}

export async function update(id, data) {
    const response = await api.put(`/marcas-roupa/${id}`, data);
    return response.data;
}

export async function remove(id) {
    await api.delete(`/marcas-roupa/${id}`);
}