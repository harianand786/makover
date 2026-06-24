<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\InquiryController;
use App\Http\Controllers\Api\Admin\GalleryController;
use App\Http\Controllers\Api\Admin\QuotationController;
use App\Http\Controllers\Api\Admin\EventController;

/*
|──────────────────────────────────────────────────────────────────────
| Public routes (no auth required)
|──────────────────────────────────────────────────────────────────────
*/

// Public contact form submission (existing)
Route::post('/clients', [ClientController::class, 'store']);

// Public gallery endpoints
Route::get('/public/gallery', [\App\Http\Controllers\Api\PublicGalleryController::class, 'index']);
Route::get('/public/categories', [\App\Http\Controllers\Api\PublicGalleryController::class, 'categories']);

/*
|──────────────────────────────────────────────────────────────────────
| Admin auth routes (no Sanctum guard — login/logout are public)
|──────────────────────────────────────────────────────────────────────
*/
Route::prefix('admin')->group(function () {
    Route::post('/login',  [AuthController::class, 'login']);

    /*
    |──────────────────────────────────────────────────────────────────
    | Protected admin routes — require Sanctum token
    |──────────────────────────────────────────────────────────────────
    */
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me',      [AuthController::class, 'me']);

        // Dashboard stats
        Route::get('/dashboard/stats', [DashboardController::class, 'stats']);

        // Inquiries (clients) — RESTful resource + extras
        Route::apiResource('inquiries', InquiryController::class);
        Route::patch('inquiries/{inquiry}/status', [InquiryController::class, 'updateStatus']);
        Route::delete('inquiries',                 [InquiryController::class, 'bulkDestroy']);
        Route::get('inquiries/export',             [InquiryController::class, 'export']);

        // Gallery images
        Route::apiResource('gallery', GalleryController::class);
        Route::post('gallery/reorder', [GalleryController::class, 'reorder']);

        // Quotations
        Route::apiResource('quotations', QuotationController::class);
        Route::post('quotations/{quotation}/send-email', [QuotationController::class, 'sendEmail']);
        Route::get('quotations/{quotation}/pdf',         [QuotationController::class, 'downloadPdf']);

        // Upcoming events
        Route::apiResource('events', EventController::class);
    });
});
