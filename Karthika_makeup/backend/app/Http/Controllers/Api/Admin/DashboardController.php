<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\GalleryImage;
use App\Models\Quotation;
use App\Models\UpcomingEvent;

class DashboardController extends Controller
{
    /**
     * Return KPI stats for the admin dashboard.
     */
    public function stats()
    {
        $now = now();

        // This month vs last month inquiry count for delta %
        $thisMonth  = Client::whereMonth('created_at', $now->month)->whereYear('created_at', $now->year)->count();
        $lastMonth  = Client::whereMonth('created_at', $now->copy()->subMonth()->month)->whereYear('created_at', $now->copy()->subMonth()->year)->count();
        $delta = $lastMonth > 0 ? round((($thisMonth - $lastMonth) / $lastMonth) * 100) : null;

        return response()->json([
            'data' => [
                'total_inquiries'    => Client::count(),
                'pending_quotations' => Quotation::where('status', 'draft')->orWhere('status', 'sent')->count(),
                'gallery_count'      => GalleryImage::count(),
                'upcoming_events'    => UpcomingEvent::where('event_date', '>=', today())->where('status', '!=', 'cancelled')->count(),
                'inquiry_delta'      => $delta,
            ],
        ]);
    }
}
