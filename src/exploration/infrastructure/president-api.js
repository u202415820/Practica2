import axios from 'axios';

const http = axios.create({
    baseURL: 'https://api.sampleapis.com/presidents'
})

export class PresidentApi {
    
    getPresidents() {
        return http.get('/presidents');
    }

}