<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class InquiryController extends Controller
{
    /**
     * List inquiries with search, status filter, and pagination.
     */
    public function index(Request $request)
    {
        $query = Client::query()->latest();

        // Search by name, email, or phone
        if ($search = $request->search) {
            $query->where(function ($q) use ($search) {
                $q->where('name',  'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        // Filter by status
        if ($status = $request->status) {
            $query->where('status', $status);
        }

        $inquiries = $query->paginate($request->per_page ?? 15);

        return response()->json($inquiries);
    }

    /**
     * Show a single inquiry.
     */
    public function show(Client $inquiry)
    {
        return response()->json(['data' => $inquiry]);
    }

    /**
     * Update inquiry status only (PATCH).
     */
    public function updateStatus(Request $request, Client $inquiry)
    {
        $request->validate(['status' => 'required|in:new,pending,confirmed,cancelled,completed']);
        $inquiry->update(['status' => $request->status]);
        return response()->json(['data' => $inquiry]);
    }

    /**
     * Bulk delete inquiries by IDs.
     */
    public function bulkDestroy(Request $request)
    {
        $request->validate(['ids' => 'required|array', 'ids.*' => 'integer']);
        Client::whereIn('id', $request->ids)->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }

    /**
     * Delete a single inquiry.
     */
    public function destroy(Client $inquiry)
    {
        $inquiry->delete();
        return response()->json(['message' => 'Deleted']);
    }

    /**
     * Export inquiries as CSV.
     */
    public function export()
    {
        $inquiries = Client::all();

        $headers = ['ID', 'Name', 'Phone', 'Email', 'Service', 'Event Date', 'Status', 'Created At'];
        $rows    = $inquiries->map(fn ($i) => [
            $i->id, $i->name, $i->phone, $i->email, $i->service, $i->date, $i->status ?? 'new', $i->created_at->toDateString(),
        ]);

        $csv = implode(',', $headers) . "\n";
        foreach ($rows as $row) {
            $csv .= implode(',', $row) . "\n";
        }

        return response($csv, 200, [
            'Content-Type'        => 'text/csv',
            'Content-Disposition' => 'attachment; filename="inquiries.csv"',
        ]);
    }
}
