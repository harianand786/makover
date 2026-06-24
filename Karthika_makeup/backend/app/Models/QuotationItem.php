<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * QuotationItem — a single line item within a quotation.
 */
class QuotationItem extends Model
{
    protected $fillable = ['quotation_id', 'description', 'qty', 'price', 'amount'];

    protected $casts = ['qty' => 'float', 'price' => 'float', 'amount' => 'float'];

    // Automatically compute amount before saving
    protected static function booted()
    {
        static::saving(function ($item) {
            $item->amount = $item->qty * $item->price;
        });
    }

    public function quotation()
    {
        return $this->belongsTo(Quotation::class);
    }
}
