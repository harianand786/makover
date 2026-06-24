<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    /**
     * List gallery images, optionally filtered by category.
     */
    public function index(Request $request)
    {
        $query = GalleryImage::with('category')->orderBy('sort_order')->latest();

        if ($catName = $request->category) {
            $query->whereHas('category', function($q) use ($catName) {
                $q->where('name', $catName);
            });
        }

        $images = $query->get()->map(function ($img) {
            $imgArray = $img->toArray();
            $imgArray['category'] = $img->category ? $img->category->name : 'Uncategorized';
            return $imgArray;
        });

        return response()->json(['data' => $images]);
    }

    /**
     * Upload a new gallery image.
     * Validates file, stores to public disk, creates DB record.
     */
    public function store(Request $request)
    {
        $request->validate([
            'image'    => 'required|image|mimes:jpg,jpeg,png,webp|max:8192',
            'category' => 'nullable|string|max:100',
            'alt'      => 'nullable|string|max:255',
        ]);

        $path = $request->file('image')->store('gallery', 'public');

        $categoryName = $request->category ?? 'Bridal';
        $category = \App\Models\Category::firstOrCreate(
            ['name' => $categoryName],
            ['slug' => \Illuminate\Support\Str::slug($categoryName)]
        );

        $image = GalleryImage::create([
            'path'       => $path,
            'url'        => Storage::disk('public')->url($path),
            'category_id' => $category->id,
            'alt'        => $request->alt ?? '',
            'sort_order' => GalleryImage::max('sort_order') + 1,
        ]);

        $image->load('category');
        $imgArray = $image->toArray();
        $imgArray['category'] = $category->name;

        return response()->json(['data' => $imgArray], 201);
    }

    /**
     * Update category / alt text of a gallery image.
     */
    public function update(Request $request, GalleryImage $gallery)
    {
        $request->validate([
            'category' => 'nullable|string|max:100',
            'alt'      => 'nullable|string|max:255',
        ]);

        $updateData = ['alt' => $request->alt];

        if ($request->filled('category')) {
            $category = \App\Models\Category::firstOrCreate(
                ['name' => $request->category],
                ['slug' => \Illuminate\Support\Str::slug($request->category)]
            );
            $updateData['category_id'] = $category->id;
        }

        $gallery->update($updateData);
        
        $gallery->load('category');
        $imgArray = $gallery->toArray();
        $imgArray['category'] = $gallery->category ? $gallery->category->name : 'Uncategorized';

        return response()->json(['data' => $imgArray]);
    }

    /**
     * Delete a gallery image and remove the file from storage.
     */
    public function destroy(GalleryImage $gallery)
    {
        Storage::disk('public')->delete($gallery->path);
        $gallery->delete();
        return response()->json(['message' => 'Deleted']);
    }

    /**
     * Reorder gallery images — accepts array of IDs in new order.
     */
    public function reorder(Request $request)
    {
        $request->validate(['ids' => 'required|array', 'ids.*' => 'integer']);

        foreach ($request->ids as $order => $id) {
            GalleryImage::where('id', $id)->update(['sort_order' => $order]);
        }

        return response()->json(['message' => 'Reordered']);
    }
}
