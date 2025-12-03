<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| Product Inventory Manager API Routes
|--------------------------------------------------------------------------
*/

// ✅ Products CRUD
Route::apiResource('products', ProductController::class);