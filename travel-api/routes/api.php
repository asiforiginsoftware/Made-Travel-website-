<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\TourPackageController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/bookings', [BookingController::class, 'store']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/packages', [TourPackageController::class, 'index']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/packages', [TourPackageController::class, 'adminIndex']);
    Route::post('/packages', [TourPackageController::class, 'store']);
    Route::put('/packages/{tourPackage}', [TourPackageController::class, 'update']);
    Route::delete('/packages/{tourPackage}', [TourPackageController::class, 'destroy']);
});
