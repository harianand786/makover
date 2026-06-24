<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\UpcomingEvent;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $query = UpcomingEvent::query()->orderBy('event_date');

        // Only upcoming events when requested
        if ($request->boolean('upcoming')) {
            $query->where('event_date', '>=', today())
                  ->where('status', '!=', 'cancelled');
        }

        return response()->json(['data' => $query->get()]);
    }

    public function show(UpcomingEvent $event)
    {
        return response()->json(['data' => $event]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'client_name' => 'required|string|max:255',
            'event_date'  => 'required|date',
            'event_type'  => 'required|string|max:100',
            'status'      => 'nullable|in:pending,confirmed,completed,cancelled',
        ]);

        $event = UpcomingEvent::create($request->all());
        return response()->json(['data' => $event], 201);
    }

    public function update(Request $request, UpcomingEvent $event)
    {
        $request->validate([
            'client_name' => 'sometimes|string|max:255',
            'event_date'  => 'sometimes|date',
            'status'      => 'nullable|in:pending,confirmed,completed,cancelled',
        ]);

        $event->update($request->all());
        return response()->json(['data' => $event]);
    }

    public function destroy(UpcomingEvent $event)
    {
        $event->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
