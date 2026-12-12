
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
    createdAt: string;
    technician?: {
        name: string;
        image?: string | null;
        area?: string;
        bio?: string;
        role?: string;
    } | null;
}

export interface BookingInput {
    phone: string;
    address: string;
    preferredDate: string;
    problemDescription: string;
}

export interface Booking {
    _id: string;
    serviceId: string;
    serviceTitle: string;
    customerId: string;
    customerEmail: string;
    phone: string;
    address: string;
    preferredDate: string;
    problemDescription: string;
    basePrice: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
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

interface BookingResponse {
    success: boolean;
    message: string;
    data?: Booking;
}

// Get all services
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

// Get one service
export async function getServiceById(
    id: string
): Promise<Service> {
    const response = await fetch(
        `${API_URL}/api/services/${id}`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Service not found");
    }

    const result = await response.json();

    return result.data;
}

// Get featured services
export async function getFeaturedServices(): Promise<Service[]> {
    const response = await fetch(
        `${API_URL}/api/services/featured`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch featured services");
    }

    const result = await response.json();

    return result.data;
}

// Create a repair booking
export async function createBooking(
    serviceId: string,
    bookingData: BookingInput,
    token: string
): Promise<BookingResponse> {
    const response = await fetch(
        `${API_URL}/api/bookings/${serviceId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(bookingData),
        }
    );

    const result: BookingResponse = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create booking.");
    }

    return result;
}
