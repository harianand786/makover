<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Quotation;
use App\Models\QuotationItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class QuotationController extends Controller
{
    public function index(Request $request)
    {
        $quotations = Quotation::with('items')->latest()->paginate(20);
        return response()->json($quotations);
    }

    public function show(Quotation $quotation)
    {
        return response()->json(['data' => $quotation->load('items')]);
    }

    /**
     * Create a quotation with its line items in a single transaction.
     */
    public function store(Request $request)
    {
        $request->validate([
            'client_name'  => 'required|string|max:255',
            'client_email' => 'nullable|email',
            'client_phone' => 'nullable|string|max:20',
            'event_date'   => 'nullable|date',
            'items'        => 'required|array|min:1',
            'items.*.description' => 'required|string',
            'items.*.qty'  => 'required|numeric|min:1',
            'items.*.price'=> 'required|numeric|min:0',
            'gst_percent'  => 'nullable|numeric|min:0|max:28',
            'total'        => 'nullable|numeric',
        ]);

        $quotation = DB::transaction(function () use ($request) {
            $q = Quotation::create($request->except('items'));
            foreach ($request->items as $item) {
                $q->items()->create($item);
            }
            return $q;
        });

        return response()->json(['data' => $quotation->load('items')], 201);
    }

    public function update(Request $request, Quotation $quotation)
    {
        DB::transaction(function () use ($request, $quotation) {
            $quotation->update($request->except('items'));
            if ($request->has('items')) {
                $quotation->items()->delete();
                foreach ($request->items as $item) {
                    $quotation->items()->create($item);
                }
            }
        });

        return response()->json(['data' => $quotation->load('items')]);
    }

    public function destroy(Quotation $quotation)
    {
        $quotation->items()->delete();
        $quotation->delete();
        return response()->json(['message' => 'Deleted']);
    }

    /**
     * Send quotation to client by email (stubbed — wire to Mailable).
     */
    public function sendEmail(Quotation $quotation)
    {
        // TODO: Mail::to($quotation->client_email)->send(new QuotationMail($quotation));
        $quotation->update(['status' => 'sent']);
        return response()->json(['message' => 'Quotation sent']);
    }

    /**
     * Generate and download PDF (stubbed — wire to Laravel Dompdf).
     */
    public function downloadPdf(Quotation $quotation)
    {
        // TODO: return Pdf::loadView('pdfs.quotation', ['quotation' => $quotation])->download("quotation-{$quotation->id}.pdf");
        return response()->json(['message' => 'PDF generation requires dompdf/laravel-dompdf'], 501);
    }
}
