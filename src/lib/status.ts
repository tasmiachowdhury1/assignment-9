/**
 * Shared status badge styling so every dashboard shows the same colours:
 *   Requested = blue, Accepted = indigo, In Progress = amber,
 *   Completed = green, Rejected = red, Cancelled = gray.
 */

const STATUS_CLASSES: Record<string, string> = {
    requested: "bg-blue-100 text-blue-700 border-blue-200",
    pending: "bg-blue-100 text-blue-700 border-blue-200",
    accepted: "bg-indigo-100 text-indigo-700 border-indigo-200",
    "in-progress": "bg-amber-100 text-amber-700 border-amber-200",
    inprogress: "bg-amber-100 text-amber-700 border-amber-200",
    completed: "bg-green-100 text-green-700 border-green-200",
    paid: "bg-green-100 text-green-700 border-green-200",
    rejected: "bg-red-100 text-red-700 border-red-200",
    cancelled: "bg-gray-100 text-gray-600 border-gray-200",
    canceled: "bg-gray-100 text-gray-600 border-gray-200",
    unpaid: "bg-amber-100 text-amber-700 border-amber-200",
};

export function statusBadgeClass(status: string): string {
    const key = (status || "").toLowerCase().replaceAll("_", "-");

    return (
        STATUS_CLASSES[key] ||
        "bg-gray-100 text-gray-600 border-gray-200"
    );
}

export function statusLabel(status: string): string {
    const key = (status || "").toLowerCase().replaceAll("_", "-");

    const labels: Record<string, string> = {
        requested: "Requested",
        pending: "Requested",
        accepted: "Accepted",
        "in-progress": "In Progress",
        inprogress: "In Progress",
        completed: "Completed",
        rejected: "Rejected",
        cancelled: "Cancelled",
        canceled: "Cancelled",
        paid: "Paid",
        unpaid: "Unpaid",
    };

    return labels[key] || status;
}

export function paymentBadgeClass(paymentStatus: string): string {
    const key = (paymentStatus || "").toLowerCase();

    if (key === "paid") {
        return "bg-green-100 text-green-700 border-green-200";
    }

    return "bg-amber-100 text-amber-700 border-amber-200";
}
