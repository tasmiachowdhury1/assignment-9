
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Service {
    _id: string;
    title: string;
    category: string;
    description: string;
    image: string;
    basePrice: number;
    estimatedDuration: string;
    serviceMode: string;
    serviceArea: string;
    technicianName: string;
    technicianEmail: string;
    approvalStatus: string;
    isAvailable: boolean;
    createdAt?: string;
}

interface ServicesResponse {
    success: boolean;
    message: string;
    data: Service[];
    pagination?: {
        currentPage: number;
        pageSize: number;
        totalServices: number;
        totalPages: number;
    };
}

interface ServiceResponse {
    success: boolean;
    message: string;
    data: Service;
}

// Get all services with search and filters
export async function getServices(
    params: Record<string, string> = {}
): Promise<ServicesResponse> {
    const searchParams = new URLSearchParams(params);

    const response = await fetch(
        `${API_URL}/api/services?${searchParams.toString()}`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch services");
    }

    return response.json();
}

// Get featured services
export async function getFeaturedServices(): Promise<Service[]> {
    const response = await fetch(`${API_URL}/api/services/featured`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch featured services");
    }

    const result: ServiceResponse & { data: Service[] } =
        await response.json();

    return result.data;
}

// Get a single service
export async function getServiceById(
    id: string
): Promise<Service> {
    const response = await fetch(`${API_URL}/api/services/${id}`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Service not found");
    }

    const result: ServiceResponse = await response.json();

    return result.data;
}
