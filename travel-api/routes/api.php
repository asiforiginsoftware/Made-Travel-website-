<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminBookingController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\AttestationServiceController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DestinationController;
use App\Http\Controllers\TourPackageController;
use App\Http\Controllers\UpcomingTripController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/bookings', [BookingController::class, 'store']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/packages', [TourPackageController::class, 'index']);
Route::get('/destinations', [DestinationController::class, 'index']);
Route::get('/upcoming-trips', [UpcomingTripController::class, 'index']);

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/bookings', [AdminBookingController::class, 'index']);
    Route::get('/users', [AdminUserController::class, 'index']);
    Route::post('/users', [AdminUserController::class, 'store']);
    Route::get('/upcoming-trips', [UpcomingTripController::class, 'index']);
    Route::post('/upcoming-trips', [UpcomingTripController::class, 'store']);
    Route::put('/upcoming-trips/{upcomingTrip}', [UpcomingTripController::class, 'update']);
    Route::delete('/upcoming-trips/{upcomingTrip}', [UpcomingTripController::class, 'destroy']);
    Route::get('/attestations', [AttestationServiceController::class, 'index']);
    Route::post('/attestations', [AttestationServiceController::class, 'store']);
    Route::put('/attestations/{attestation}', [AttestationServiceController::class, 'update']);
    Route::delete('/attestations/{attestation}', [AttestationServiceController::class, 'destroy']);
    Route::get('/packages', [TourPackageController::class, 'adminIndex']);
    Route::post('/packages', [TourPackageController::class, 'store']);
    Route::put('/packages/{tourPackage}', [TourPackageController::class, 'update']);
    Route::delete('/packages/{tourPackage}', [TourPackageController::class, 'destroy']);
    Route::get('/destinations', [DestinationController::class, 'adminIndex']);
    Route::post('/destinations', [DestinationController::class, 'store']);
    Route::put('/destinations/{destination}', [DestinationController::class, 'update']);
    Route::delete('/destinations/{destination}', [DestinationController::class, 'destroy']);
});
