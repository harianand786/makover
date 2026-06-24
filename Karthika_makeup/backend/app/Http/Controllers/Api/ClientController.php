<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Client;

class ClientController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'phone'   => ['required', 'regex:/^[0-9\s\-\+\(\)]{10,15}$/', 'unique:clients,phone'],
            'email'   => 'required|email|max:255',
            'service' => 'required|string|max:255',
            'date'    => 'required|date',
            'message' => 'required|string',
        ]);

        $client = Client::create($validated);

        return response()->json([
            'message' => 'Booking Saved Successfully',
            'client' => $client
        ], 201);
    }
}
