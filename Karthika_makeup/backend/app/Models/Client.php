<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Client model — represents a contact/booking inquiry from the public site.
 * Existing table: clients
 */
class Client extends Model
{
    protected $fillable = [
        'name', 'phone', 'email', 'service', 'date', 'message', 'status',
    ];

    protected $casts = [
        'date' => 'date',
    ];
}
