<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * UpcomingEvent — a scheduled bridal event / project on the calendar.
 */
class UpcomingEvent extends Model
{
    protected $fillable = [
        'client_name', 'client_phone', 'client_email',
        'event_type', 'event_date', 'event_time',
        'venue', 'artist', 'status', 'notes',
    ];

    protected $casts = [
        'event_date' => 'date',
    ];
}
