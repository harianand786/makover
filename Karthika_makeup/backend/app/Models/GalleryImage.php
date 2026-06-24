<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * GalleryImage — portfolio images uploaded by the admin.
 */
class GalleryImage extends Model
{
    protected $fillable = ['path', 'url', 'category_id', 'alt', 'sort_order'];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
