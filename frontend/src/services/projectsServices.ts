import { Project } from '../types';

export const fetchProjects = async (
    method: 'GET' | 'POST',
    endpointPath: string
): Promise<Project[]> => {
    const formattedPath = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;
    const fullUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${formattedPath}`;
    
    const response = await fetch(fullUrl, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        }
    });
    
    // Check for specific error status codes
    if (response.status === 404) {
        throw new Error('Endpoint not found (404)');
    } else if (response.status === 403) {
        throw new Error('Access forbidden (403)');
    } else if (!response.ok) {
        throw new Error(`Failed to fetch projects (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
        throw new Error('Invalid response format. Expected an array of projects.');
    }
    
    return data;
};
