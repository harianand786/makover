<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Quotation — a price estimate sent to a client.
 */
class Quotation extends Model
{
    protected $fillable = [
        'client_name', 'client_email', 'client_phone',
        'event_date', 'subtotal', 'gst_percent', 'gst_amount',
        'additional_charges', 'total', 'notes',
        'payment_terms', 'expiry_date', 'status',
    ];

    protected $casts = [
        'event_date'   => 'date',
        'expiry_date'  => 'date',
        'subtotal'     => 'float',
        'gst_percent'  => 'float',
        'gst_amount'   => 'float',
        'additional_charges' => 'float',
        'total'        => 'float',
    ];

    public function items()
    {
        return $this->hasMany(QuotationItem::class);
    }
}
