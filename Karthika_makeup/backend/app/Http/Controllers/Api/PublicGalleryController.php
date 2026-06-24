<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class PublicGalleryController extends Controller
{
    public function categories()
    {
        $categories = \App\Models\Category::has('gallery_images')->get(['id', 'name', 'slug']);
        return response()->json(['data' => $categories]);
    }

    /**
     * Fetch paginated gallery images for the public frontend.
     */
    public function index(Request $request)
    {
        $category = $request->query('category', 'All');
        
        $cursor = $request->query('cursor', '');
        
        $query = GalleryImage::with('category')->orderBy('sort_order', 'asc')->orderBy('id', 'desc');

        if ($category !== 'All') {
            $query->whereHas('category', function($q) use ($category) {
                $q->where('name', $category);
            });
        }

        $images = $query->cursorPaginate(12);

        $mappedData = collect($images->items())->map(function ($img) {
            return [
                'id' => $img->id,
                'src' => \Illuminate\Support\Facades\Storage::disk('public')->url($img->path),
                'alt' => $img->alt ?? 'Karthika Makeup Gallery Image',
                'category' => $img->category ? $img->category->name : 'Uncategorized'
            ];
        });

        return response()->json([
            'data' => $mappedData,
            'next_cursor' => $images->nextCursor() ? $images->nextCursor()->encode() : null,
            'has_more' => $images->hasMorePages()
        ]);
    }
}
