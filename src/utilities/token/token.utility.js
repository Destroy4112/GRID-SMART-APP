import { jwtDecode } from 'jwt-decode';

export function isTokenExpired(token, leewaySec = 15) {
    if (!token) return true;
    try {
        const { exp } = jwtDecode(token);
        if (!exp) return true;
        const now = Math.floor(Date.now() / 1000);
        return exp <= (now - leewaySec);
    } catch {
        return true;
    }
}
