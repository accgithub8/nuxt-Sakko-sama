import { request } from './api'

const HOSTNAME = 'http://localhost:4002'
export function index() {
    // return request('get', `${HOSTNAME}`)
    const url = `${HOSTNAME}/api/datas/`
    return request('get', url, {}, true)
}

export function show(id) {
    // return request('get', `${HOSTNAME}`)
    const url = `${HOSTNAME}/api/datas/${id}`
    return request('get', url, {}, true)
}

export function create(name, email, phone) {
    // return request('get', `${HOSTNAME}`)
    const url = `${HOSTNAME}/api/datas/`
    return request('post', url, { blog: { name, email, phone } }, true)
}

export function update(id, name, email, phone) {
    // return request('get', `${HOSTNAME}`)
    const url = `${HOSTNAME}/api/datas/${id}`
    return request('put', url, { blog: { name, email, phone } }, true)
}

export function destroy(id) {
    // return request('get', `${HOSTNAME}`)
    const url = `${HOSTNAME}/api/datas/${id}`
    return request('delete', url, {}, true)
}
